"""Home Assistant sidebar and archive access for Sunrise Ford Triplog."""

import logging
from asyncio import Lock
from datetime import date, timedelta
from pathlib import Path

import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .const import BUILD, CONF_ODOMETER, CONF_OSRM_ENABLED, CONF_OSRM_URL, CONF_TRACKER, DOMAIN
from .osrm_client import FordTriplogOSRMClient
from .route_estimates import add_estimates
from .customer_api import async_customers, directory_for, store_for
from .customers import endpoint as trip_endpoint
from .customers import named_business, street_address
from .journey import build_pause_id
from .location_label import short_location, us_address
from .route_history import async_build_route_feature_collection
from .utils import format_address_short
from .visit_timeline import adjacent_days, archive_stops, normalize_distance, review_drive, stop_rows
from .visit_export import export_period
from .timeline_evidence import timeline_trips

_PANEL_PATH = "sunrise-ford-triplog-logbook"
_SCRIPT_PATH = f"/{DOMAIN}/logbook.js"
_API_REGISTERED = "_logbook_api_registered"


def _vehicles(hass):
    return {
        entry.entry_id: entry.title
        for entry in hass.config_entries.async_entries(DOMAIN)
        if "journey_storage" in hass.data.get(DOMAIN, {}).get(entry.entry_id, {})
    }


def _vehicle_picture_entity(hass, config):
    """Return an entity whose entity_picture shows the vehicle, if any.

    Prefers an image entity on the same device as the vehicle's source
    entities (for example FordPass' vehicle image), then a source entity
    that has its own entity_picture.
    """
    if not isinstance(config, dict):
        return None
    registry = er.async_get(hass)
    sources = [config.get(key) for key in (CONF_TRACKER, CONF_ODOMETER)]
    for entity_id in filter(None, sources):
        entry = registry.async_get(entity_id)
        if entry is None or entry.device_id is None:
            continue
        images = sorted(
            (
                item.entity_id
                for item in er.async_entries_for_device(registry, entry.device_id)
                if item.domain == "image" and item.disabled_by is None
            ),
            key=lambda image_id: "vehicle" not in image_id,
        )
        if images:
            return images[0]
    for entity_id in filter(None, sources):
        state = hass.states.get(entity_id)
        if state is not None and state.attributes.get("entity_picture"):
            return entity_id
    return None


def _timestamp(value):
    try:
        parsed = dt_util.parse_datetime(value or "")
    except (TypeError, ValueError):
        return None
    if parsed is not None and parsed.tzinfo is None:
        return parsed.replace(tzinfo=dt_util.UTC)
    return parsed


@websocket_api.require_admin
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/logbook",
    vol.Optional("entry_id"): str,
    vol.Optional("date"): str,
    vol.Optional("period"): vol.In(("day", "week")),
    vol.Optional("export"): vol.In(("xlsx", "csv")),
})
@websocket_api.async_response
async def async_logbook(hass, connection, msg):
    """Read one day or the Sunday–Saturday week containing the local date."""
    vehicles = _vehicles(hass)
    entry_id = msg.get("entry_id")
    if entry_id is not None and entry_id not in vehicles:
        connection.send_error(msg["id"], "not_found", "Vehicle is unavailable")
        return
    try:
        selected_date = date.fromisoformat(msg.get("date", dt_util.now().date().isoformat()))
        days = [selected_date]
        if msg.get("period") == "week":
            sunday = selected_date - timedelta(days=(selected_date.weekday() + 1) % 7)
            days = [sunday + timedelta(days=i) for i in range(7)]
    except (ValueError, OverflowError):
        connection.send_error(msg["id"], "invalid_format", "Invalid date")
        return
    dates = [day.isoformat() for day in days]
    entry_id = entry_id or next(iter(vehicles), None)
    rows = []
    journeys = []
    # Compact trip addresses by trip_id, used as fallback labels for journeys.
    trip_locations: dict[str, tuple[str | None, str | None]] = {}
    directory_warning = False
    matches = {}
    map_trips = {}
    ignored = []
    neighbors = None
    pauses = {}

    def item_location(item, endpoint):
        if item is None:
            return None
        start, end = trip_locations.get(item.item_id, (None, None))
        if match := matches.get((item.item_id, endpoint)):
            return match["name"]
        fallback = start if endpoint == "start" else end
        return short_location(getattr(item, f"{endpoint}_location", None), fallback)

    if entry_id:
        runtime = hass.data[DOMAIN][entry_id]
        try:
            data = await store_for(hass).read()
            directory = directory_for(hass, runtime, data)
        except Exception:
            logging.getLogger(__name__).exception("Customer directory unavailable")
            directory_warning = True
            directory = directory_for(hass, runtime, {"customers": []})
        archived = await runtime["journey_storage"].get_all_journeys()
        def local_time(value):
            stamp = _timestamp(value)
            return dt_util.as_local(stamp) if stamp else None

        odometer = (runtime.get("config") or {}).get(CONF_ODOMETER)
        sensor = hass.states.get(odometer) if odometer else None
        miles = bool(sensor and sensor.attributes.get("unit_of_measurement") == "mi")
        raw = await timeline_trips(hass, runtime["history"])
        drives, ignored, spans = archive_stops(raw, directory, local_time, days)
        if len(days) == 1:
            neighbors = adjacent_days(drives, selected_date, local_time)
        relevant = {t["trip_id"] for _, _, a, b in spans for t in (a, b) if t}
        for journey in archived:
            if str(journey.date) in dates:
                relevant.update(journey.trip_ids)
            for current, following in zip(journey.items, journey.items[1:]):
                end = _timestamp(current.end_time)
                if end and dt_util.as_local(end).date() in days:
                    relevant.update((current.item_id, following.item_id))

        def add_row(kind, start_time, **details):
            start = _timestamp(start_time)
            if start and (local_day := dt_util.as_local(start).date()) in days:
                rows.append((start.timestamp(), {
                    "day": local_day.isoformat(),
                    "type": kind, "start_time": start.isoformat(), **details,
                }))

        for trip in drives:
            start = _timestamp(trip.get("start_time"))
            if trip.get("trip_id") not in relevant and (
                not start or dt_util.as_local(start).date() not in days
            ):
                continue
            details = {
                key: trip.get(key)
                for key in (
                    "trip_id", "end_time", "distance_km", "duration_seconds",
                    "average_speed_kmh",
                )
            }
            normalize_distance(trip, details, miles)
            timing = trip.get("timing") or {}
            if timing.get("ignition_on"):
                details["parked_start"] = timing["ignition_on"]
            if timing.get("pause_seconds"):
                details["pause_seconds"] = timing["pause_seconds"]
            if trip.get("timeline_parent"):
                details["timeline_parent"] = trip["timeline_parent"]
                details["timeline"] = True
            details["review"] = review_drive(trip, details)
            end = _timestamp(details["end_time"])
            details["end_time"] = end.isoformat() if end else None
            for endpoint in ("start", "end"):
                coords, label, fields = trip_endpoint(trip, endpoint)
                match = directory.resolve(coords, label, fields)
                if match:
                    matches[trip["trip_id"], endpoint] = match
                details[f"{endpoint}_match"] = match
                details[f"{endpoint}_coords"] = coords
                details[f"{endpoint}_street"] = street_address(label, fields)
                details[f"{endpoint}_business"] = (
                    label.split(",")[0].strip() if named_business(label, fields) else None
                )
                address = trip.get(f"{endpoint}_address")
                if isinstance(address, dict):
                    address = address.get("display_name") or format_address_short(address) or label
                details[f"{endpoint}_location"] = us_address(fields) or short_location(
                    address if isinstance(address, str) else None
                )
            if details["trip_id"] and start:
                details["start_time"] = start.isoformat()
                map_trips[details["trip_id"]] = details
                trip_locations[details["trip_id"]] = (
                    details["start_location"], details["end_location"],
                )

        for journey in archived:
            summary = None
            if str(journey.date) in dates:
                summary = {
                    key: getattr(journey, key)
                    for key in (
                        "trip_count", "distance_km",
                        "total_duration_seconds", "driving_duration_seconds",
                    )
                }
                for endpoint, index in (("start", 0), ("end", -1)):
                    timestamp = _timestamp(getattr(journey, f"{endpoint}_time"))
                    summary[f"{endpoint}_time"] = timestamp.isoformat() if timestamp else None
                    address = getattr(journey, f"{endpoint}_address")
                    if isinstance(address, dict):
                        address = us_address(address) or address.get("display_name") or format_address_short(address)
                    item = journey.items[index] if journey.items else None
                    summary[f"{endpoint}_location"] = (
                        item_location(item, endpoint) or short_location(address)
                    )
                summary["journey_id"] = journey.journey_id
                summary["day"] = str(journey.date)
                summary["has_trips"] = bool(journey.trip_ids)
                summary["map_trips"] = [
                    row for row in map_trips.values()
                    if row.get("timeline_parent", row["trip_id"]) in journey.trip_ids
                ]
                summary["stages"] = []
                if summary["map_trips"]:
                    journeys.append(summary)
            for index, current in enumerate(journey.items):
                if summary is not None:
                    timestamp = _timestamp(current.start_time)
                    summary["stages"].append({
                        "type": current.item_type,
                        "time": timestamp.isoformat() if timestamp else None,
                        "location": item_location(current, "end"),
                    })
                if index + 1 == len(journey.items):
                    continue
                following = journey.items[index + 1]
                start = _timestamp(current.end_time)
                end = _timestamp(following.start_time)
                if not start or not end or end <= start:
                    continue
                duration = (end - start).total_seconds()
                pause_id = build_pause_id(current.item_id, following.item_id)
                override = journey.pause_overrides.get(pause_id, {})
                location = (
                    (matches.get((current.item_id, "end")) or
                     matches.get((following.item_id, "start")) or {}).get("name")
                    or item_location(current, "end") or item_location(following, "start")
                )
                if summary is not None:
                    summary["stages"].append({
                        "type": "pause", "time": start.isoformat(),
                        "location": override.get("location") or location,
                        "title": override.get("title"), "duration_seconds": duration,
                    })
                pauses[current.item_id, following.item_id] = {
                    "journey_id": journey.journey_id, "pause_id": pause_id, "details": override,
                }

        for stop in stop_rows(spans, map_trips, days, pauses):
            rows.append((_timestamp(stop["start_time"]).timestamp(), stop))
        for trip in drives:
            if trip.get("trip_id") in map_trips:
                add_row("trip", **map_trips[trip["trip_id"]])

    journeys.sort(key=lambda item: item["start_time"] or "")
    ordered = [row for _, row in sorted(rows, key=lambda item: item[0])]
    if msg.get("export"):
        if directory_warning:
            connection.send_error(msg["id"], "unavailable", "Reload the directory before exporting.")
            return
        file = await hass.async_add_executor_job(export_period, ordered, dates, msg["export"], dt_util.as_local)
        connection.send_result(msg["id"], file)
        return

    connection.send_result(msg["id"], {
        "vehicles": vehicles,
        "directory_warning": directory_warning,
        "vehicle_picture_entity": _vehicle_picture_entity(
            hass, hass.data[DOMAIN].get(entry_id, {}).get("config")
        ) if entry_id else None,
        "entry_id": entry_id,
        "date": selected_date.isoformat(),
        "days": dates,
        "journeys": journeys,
        "rows": ordered,
        "ignored": ignored,
        "neighbors": neighbors,
    })


@websocket_api.require_admin
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/logbook/route",
    vol.Required("entry_id"): str,
    vol.Exclusive("trip_id", "route_target"): vol.All(str, vol.Length(min=1)),
    vol.Exclusive("trip_ids", "route_target"): vol.All(
        [vol.All(str, vol.Length(min=1, max=256))], vol.Length(min=1, max=100)
    ),
    vol.Exclusive("journey_id", "route_target"): vol.All(str, vol.Length(min=1)),
})
@websocket_api.async_response
async def async_logbook_route(hass, connection, msg):
    """Return stored route segments for a trip or journey on this vehicle."""
    entry_id = msg["entry_id"]
    if entry_id not in _vehicles(hass):
        connection.send_error(msg["id"], "not_found", "Vehicle is unavailable")
        return
    runtime = hass.data[DOMAIN][entry_id]
    if "journey_id" in msg:
        journey = await runtime["journey_storage"].load_journey_by_id(msg["journey_id"])
        if journey is None:
            connection.send_error(msg["id"], "not_found", "Journey is unavailable")
            return
        trip_ids = journey.trip_ids
    elif "trip_ids" in msg:
        trip_ids = list(dict.fromkeys(msg["trip_ids"]))
    elif "trip_id" in msg:
        trip_ids = [msg["trip_id"]]
    else:
        connection.send_error(msg["id"], "invalid_format", "Select a trip or journey")
        return
    route = await async_build_route_feature_collection(runtime["route_storage"], trip_ids)
    config = runtime.get("config") or {}
    route["tracker"] = config.get(CONF_TRACKER)
    if config.get(CONF_OSRM_ENABLED) and config.get(CONF_OSRM_URL):
        client = FordTriplogOSRMClient(hass, config[CONF_OSRM_URL], timeout_seconds=3)
        await add_estimates(runtime, trip_ids, route["features"], client)
    connection.send_result(msg["id"], route)


async def async_register_logbook(hass: HomeAssistant) -> None:
    """Register the shared sidebar once for all configured vehicles."""
    domain_data = hass.data[DOMAIN]
    if "_logbook_registration_lock" not in domain_data:
        domain_data["_logbook_registration_lock"] = Lock()
    async with domain_data["_logbook_registration_lock"]:
        if not domain_data.get(_API_REGISTERED):
            script = Path(__file__).parent / "frontend" / "logbook.js"
            await hass.http.async_register_static_paths([
                StaticPathConfig(_SCRIPT_PATH, str(script), cache_headers=False),
                StaticPathConfig(f"/{DOMAIN}/customers.js", str(script.with_name("customers.js")), cache_headers=False),
                StaticPathConfig(f"/{DOMAIN}/trip-map.js", str(script.with_name("trip-map.js")), cache_headers=False),
            ])
            websocket_api.async_register_command(hass, async_logbook)
            websocket_api.async_register_command(hass, async_logbook_route)
            websocket_api.async_register_command(hass, async_customers)
            domain_data[_API_REGISTERED] = True
        if not domain_data.get("_logbook_panel_registered"):
            await panel_custom.async_register_panel(
                hass,
                webcomponent_name="sunrise-ford-triplog-logbook",
                frontend_url_path=_PANEL_PATH,
                sidebar_title="Sunrise Triplog",
                sidebar_icon="mdi:book-open-page-variant",
                module_url=f"{_SCRIPT_PATH}?v={BUILD}",
                require_admin=True,
                trust_external=True,
            )
            domain_data["_logbook_panel_registered"] = True


def async_remove_logbook_if_unused(hass: HomeAssistant) -> None:
    """Remove the sidebar when the final vehicle is unloaded."""
    domain_data = hass.data[DOMAIN]
    if not _vehicles(hass) and domain_data.pop("_logbook_panel_registered", False):
        frontend.async_remove_panel(hass, _PANEL_PATH)
