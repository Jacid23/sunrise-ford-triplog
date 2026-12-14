"""Admin-only directory API shared by the vehicle panels."""

import logging
from asyncio import Lock

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .customer_visits import visit_history
from .customers import Directory, change
from .timeline_evidence import timeline_trips

_LOGGER = logging.getLogger(__name__)


class CustomerStore:
    def __init__(self, hass):
        self.store = Store(hass, 1, f"{DOMAIN}.customers", private=True)
        self.lock = Lock()
        self.snapshot = None

    async def read(self):
        async with self.lock:
            if self.snapshot is None:
                data = await self.store.async_load()
                if data is None:
                    data = {"revision": 0, "customers": []}
                if (
                    not isinstance(data, dict)
                    or not isinstance(data.get("revision"), int)
                    or not isinstance(data.get("customers"), list)
                    or (
                        data["customers"]
                        and change([], "import", data["customers"]) != data["customers"]
                    )
                ):
                    raise ValueError("Cannot read the saved customer directory.")
                self.snapshot = data
            return self.snapshot

    async def update(self, revision, action, payload):
        await self.read()
        async with self.lock:
            if self.snapshot["revision"] != revision:
                raise ValueError(
                    "Directory changed in another session. Refresh before editing."
                )
            records = change(self.snapshot["customers"], action, payload)
            if records != self.snapshot["customers"]:
                data = {"revision": revision + 1, "customers": records}
                await self.store.async_save(data)
                self.snapshot = data
            return self.snapshot


def store_for(hass):
    runtime = hass.data[DOMAIN]
    if "_customer_store" not in runtime:
        runtime["_customer_store"] = CustomerStore(hass)
    return runtime["_customer_store"]


def directory_for(hass, runtime, data):
    home = hass.states.get("zone.home")
    places = getattr(runtime.get("coordinator"), "user_place_storage", None)
    return Directory(data["customers"], places, dict(home.attributes) if home else None)


def _local_time(stamp):
    try:
        dt = dt_util.parse_datetime(stamp or "")
    except (TypeError, ValueError):
        return None
    return (
        dt_util.as_local(dt if dt.tzinfo else dt.replace(tzinfo=dt_util.UTC))
        if dt
        else None
    )


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/customers",
        vol.Required("entry_id"): str,
        vol.Optional("action", default="list"): vol.In(
            ["list", "save", "import", "delete"]
        ),
        vol.Optional("revision"): int,
        vol.Optional("payload"): vol.Any(str, dict, list),
    }
)
@websocket_api.async_response
async def async_customers(hass, connection, msg):
    """Load the private directory and matched stops for the selected vehicle."""
    runtime = hass.data[DOMAIN].get(msg["entry_id"])
    if not isinstance(runtime, dict) or "history" not in runtime:
        connection.send_error(msg["id"], "not_found", "Vehicle is unavailable")
        return
    try:
        store = store_for(hass)
        if msg["action"] == "list":
            data = await store.read()
        else:
            data = await store.update(
                msg.get("revision"), msg["action"], msg.get("payload")
            )
        directory = directory_for(hass, runtime, data)
        trips = await timeline_trips(hass, runtime["history"])
        visits = await hass.async_add_executor_job(
            visit_history, trips, directory, _local_time
        )
        connection.send_result(msg["id"], {**data, "visits": visits})
    except ValueError as error:
        connection.send_error(msg["id"], "invalid_format", str(error))
    except Exception:
        _LOGGER.exception("Customer directory operation failed")
        connection.send_error(
            msg["id"],
            "unknown_error",
            "Cannot load customer data. Refresh to check the saved records.",
        )
