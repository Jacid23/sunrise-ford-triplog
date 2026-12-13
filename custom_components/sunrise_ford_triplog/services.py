"""
Sunrise Ford Triplog

Home Assistant service actions.
"""

from __future__ import annotations

import asyncio
import logging
from datetime import date, datetime, timezone
from typing import Any, Mapping

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers.dispatcher import async_dispatcher_send

from .const import DOMAIN
from .journey_rebuilder import FordTriplogJourneyRebuilder
from .journey_storage import FordTriplogJourneyStorage
from .journey import build_pause_id
from .const import SIGNAL_LAST_JOURNEY_UPDATED
from .route_storage import FordTriplogRouteStorage
from .route_matching import verified_osrm_match, RouteMatchRejected
from .route_quality import geometry_coordinates
from .osrm_client import (
    FordTriplogOSRMClient,
    FordTriplogOSRMError,
)
from .const import (
    CONF_OSRM_ENABLED,
    CONF_OSRM_URL,
    CONF_OSRM_MATCH_RADIUS,
    DEFAULT_OSRM_ENABLED,
    DEFAULT_OSRM_URL,
    DEFAULT_OSRM_MATCH_RADIUS,
)

_LOGGER = logging.getLogger(__name__)

SERVICE_UPDATE_JOURNEYS = "update_journeys"
SERVICE_REBUILD_JOURNEYS = "rebuild_journeys"
SERVICE_DELETE_JOURNEYS = "delete_journeys"
SERVICE_EDIT_PAUSE = "edit_pause"
SERVICE_CLEAR_PAUSE_EDIT = "clear_pause_edit"
SERVICE_REBUILD_LAST_ROUTE = "rebuild_last_route"

ATTR_ENTRY_ID = "entry_id"
ATTR_START_DATE = "start_date"
ATTR_END_DATE = "end_date"
ATTR_COST_TOTAL = "cost_total"
ATTR_CURRENCY = "currency"
ATTR_JOURNEY_ID = "journey_id"
ATTR_PAUSE_ID = "pause_id"
ATTR_CATEGORY = "category"
ATTR_TITLE = "title"
ATTR_NOTE = "note"
ATTR_LOCATION = "location"


JOURNEY_MAINTENANCE_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): vol.All(
            str,
            vol.Length(min=1),
        ),
        vol.Optional(ATTR_START_DATE): vol.Coerce(date.fromisoformat),
        vol.Optional(ATTR_END_DATE): vol.Coerce(date.fromisoformat),
    }
)


EDIT_PAUSE_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): vol.All(str, vol.Length(min=1)),
        vol.Required(ATTR_JOURNEY_ID): vol.All(str, vol.Length(min=1)),
        vol.Required(ATTR_PAUSE_ID): vol.All(str, vol.Length(min=1)),
        vol.Optional(ATTR_CATEGORY): vol.Any(None, str),
        vol.Optional(ATTR_TITLE): vol.Any(None, str),
        vol.Optional(ATTR_NOTE): vol.Any(None, str),
        vol.Optional(ATTR_LOCATION): vol.Any(None, str),
        vol.Optional(ATTR_COST_TOTAL): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0))),
        vol.Optional(ATTR_CURRENCY): vol.Any(None, vol.All(str, str.upper, vol.Length(min=3, max=3))),
    }
)

CLEAR_PAUSE_EDIT_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): vol.All(str, vol.Length(min=1)),
        vol.Required(ATTR_JOURNEY_ID): vol.All(str, vol.Length(min=1)),
        vol.Required(ATTR_PAUSE_ID): vol.All(str, vol.Length(min=1)),
    }
)


REBUILD_LAST_ROUTE_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): vol.All(
            str,
            vol.Length(min=1),
        ),
    }
)


# ---------------------------------------------------------------------------
# Service wrappers
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# Journey maintenance services
# ---------------------------------------------------------------------------

def _validate_journey_date_range(
    start_date: date | None,
    end_date: date | None,
) -> None:
    """Validate an inclusive Journey maintenance date range."""

    if (
        start_date is not None
        and end_date is not None
        and start_date > end_date
    ):
        raise ServiceValidationError(
            "start_date must not be after end_date"
        )


def _extract_journey_rebuilder(
    runtime_data: Any,
) -> FordTriplogJourneyRebuilder | None:
    """Extract the Journey rebuilder from runtime data."""

    if isinstance(
        runtime_data,
        FordTriplogJourneyRebuilder,
    ):
        return runtime_data

    if isinstance(runtime_data, Mapping):
        candidate = runtime_data.get("journey_rebuilder")
        if isinstance(
            candidate,
            FordTriplogJourneyRebuilder,
        ):
            return candidate

    candidate = getattr(
        runtime_data,
        "journey_rebuilder",
        None,
    )

    if isinstance(
        candidate,
        FordTriplogJourneyRebuilder,
    ):
        return candidate

    return None


def _resolve_journey_rebuilder(
    hass: HomeAssistant,
    entry_id: str | None,
) -> FordTriplogJourneyRebuilder:
    """Resolve the Journey rebuilder for one config entry."""

    domain_data = hass.data.get(DOMAIN)

    if not isinstance(domain_data, Mapping):
        raise HomeAssistantError(
            "Sunrise Ford Triplog is not initialized"
        )

    candidates: list[
        tuple[str, FordTriplogJourneyRebuilder]
    ] = []

    for candidate_entry_id, runtime_data in domain_data.items():
        rebuilder = _extract_journey_rebuilder(runtime_data)

        if rebuilder is not None:
            candidates.append(
                (
                    str(candidate_entry_id),
                    rebuilder,
                )
            )

    if entry_id is not None:
        normalized_entry_id = entry_id.strip()

        for candidate_entry_id, rebuilder in candidates:
            if candidate_entry_id == normalized_entry_id:
                return rebuilder

        raise HomeAssistantError(
            "No Journey rebuilder exists for config entry "
            f"{normalized_entry_id}"
        )

    if not candidates:
        raise HomeAssistantError(
            "No initialized Sunrise Ford Triplog Journey rebuilder was found"
        )

    if len(candidates) > 1:
        raise HomeAssistantError(
            "Several Sunrise Ford Triplog config entries are active. "
            "Specify entry_id."
        )

    return candidates[0][1]


def _extract_journey_storage(runtime_data: Any) -> FordTriplogJourneyStorage | None:
    if isinstance(runtime_data, FordTriplogJourneyStorage):
        return runtime_data
    if isinstance(runtime_data, Mapping):
        candidate = runtime_data.get("journey_storage")
        if isinstance(candidate, FordTriplogJourneyStorage):
            return candidate
    return None


def _resolve_journey_storage(hass: HomeAssistant, entry_id: str | None) -> FordTriplogJourneyStorage:
    domain_data = hass.data.get(DOMAIN)
    if not isinstance(domain_data, Mapping):
        raise HomeAssistantError("Sunrise Ford Triplog is not initialized")
    candidates = [(str(eid), storage) for eid, runtime in domain_data.items() if (storage := _extract_journey_storage(runtime)) is not None]
    if entry_id is not None:
        for eid, storage in candidates:
            if eid == str(entry_id).strip():
                return storage
        raise HomeAssistantError(f"No Journey storage exists for config entry {entry_id}")
    if len(candidates) != 1:
        raise HomeAssistantError("Specify entry_id because the Journey storage is unavailable or ambiguous")
    return candidates[0][1]


def _valid_pause_ids(journey) -> set[str]:
    return {
        build_pause_id(current.item_id, following.item_id)
        for current, following in zip(journey.items, journey.items[1:])
        if current.end_time and following.start_time
    }


async def _async_edit_pause(hass: HomeAssistant, call: ServiceCall) -> dict[str, Any]:
    storage = _resolve_journey_storage(hass, call.data.get(ATTR_ENTRY_ID))
    journey_id = call.data[ATTR_JOURNEY_ID].strip()
    pause_id = call.data[ATTR_PAUSE_ID].strip()
    journey = await storage.load_journey_by_id(journey_id)
    if journey is None:
        raise ServiceValidationError(f"Journey not found: {journey_id}")
    if pause_id not in _valid_pause_ids(journey):
        raise ServiceValidationError(f"Pause not found in journey: {pause_id}")
    override = dict(journey.pause_overrides.get(pause_id, {}))
    for field_name in (ATTR_CATEGORY, ATTR_TITLE, ATTR_NOTE, ATTR_LOCATION, ATTR_COST_TOTAL, ATTR_CURRENCY):
        if field_name not in call.data:
            continue
        value = call.data[field_name]
        if isinstance(value, str):
            value = value.strip()
        if value in (None, ""):
            override.pop(field_name, None)
        else:
            override[field_name] = value
    override["updated_at"] = datetime.now(timezone.utc).isoformat()
    journey.pause_overrides[pause_id] = override
    await storage.save_archived_journey(journey)
    async_dispatcher_send(hass, SIGNAL_LAST_JOURNEY_UPDATED)
    return {"updated": True, "journey_id": journey_id, "pause_id": pause_id, "pause": override}


async def _async_clear_pause_edit(hass: HomeAssistant, call: ServiceCall) -> dict[str, Any]:
    storage = _resolve_journey_storage(hass, call.data.get(ATTR_ENTRY_ID))
    journey_id = call.data[ATTR_JOURNEY_ID].strip()
    pause_id = call.data[ATTR_PAUSE_ID].strip()
    journey = await storage.load_journey_by_id(journey_id)
    if journey is None:
        raise ServiceValidationError(f"Journey not found: {journey_id}")
    removed = journey.pause_overrides.pop(pause_id, None) is not None
    await storage.save_archived_journey(journey)
    async_dispatcher_send(hass, SIGNAL_LAST_JOURNEY_UPDATED)
    return {"updated": removed, "journey_id": journey_id, "pause_id": pause_id}


async def _async_execute_journey_maintenance(
    hass: HomeAssistant,
    call: ServiceCall,
    *,
    operation: str,
) -> dict[str, Any]:
    """Execute one Journey maintenance action."""

    start_date = call.data.get(ATTR_START_DATE)
    end_date = call.data.get(ATTR_END_DATE)

    _validate_journey_date_range(
        start_date,
        end_date,
    )

    rebuilder = _resolve_journey_rebuilder(
        hass,
        call.data.get(ATTR_ENTRY_ID),
    )

    if operation == "update":
        result = await rebuilder.async_update_journeys(
            start_date=start_date,
            end_date=end_date,
        )
    elif operation == "rebuild":
        result = await rebuilder.async_rebuild_journeys(
            start_date=start_date,
            end_date=end_date,
        )
    elif operation == "delete":
        result = await rebuilder.async_delete_journeys(
            start_date=start_date,
            end_date=end_date,
        )
    else:
        raise HomeAssistantError(
            f"Unsupported Journey maintenance operation: {operation}"
        )

    result_data = result.to_dict()

    _LOGGER.info(
        "Journey maintenance completed: %s",
        result_data,
    )

    return result_data


def _resolve_route_runtime(
    hass: HomeAssistant,
    entry_id: str | None,
) -> tuple[str, Mapping[str, Any]]:
    """Resolve one loaded Sunrise Ford Triplog runtime for route maintenance."""

    domain_data = hass.data.get(DOMAIN)

    if not isinstance(domain_data, Mapping):
        raise HomeAssistantError("Sunrise Ford Triplog is not initialized")

    candidates: list[tuple[str, Mapping[str, Any]]] = []

    for candidate_entry_id, runtime_data in domain_data.items():
        if not isinstance(runtime_data, Mapping):
            continue
        if isinstance(runtime_data.get("route_storage"), FordTriplogRouteStorage):
            candidates.append((str(candidate_entry_id), runtime_data))

    if entry_id is not None:
        normalized = str(entry_id).strip()
        for candidate_entry_id, runtime_data in candidates:
            if candidate_entry_id == normalized:
                return candidate_entry_id, runtime_data
        raise HomeAssistantError(
            f"No Route storage exists for config entry {normalized}"
        )

    if not candidates:
        raise HomeAssistantError(
            "No initialized Sunrise Ford Triplog Route storage was found"
        )

    if len(candidates) > 1:
        raise HomeAssistantError(
            "Several Sunrise Ford Triplog config entries are active. Specify entry_id."
        )

    return candidates[0]


async def _async_rebuild_last_route(
    hass: HomeAssistant,
    call: ServiceCall,
) -> dict[str, Any]:
    """Rebuild the most recent stored route using configured local OSRM."""

    entry_id, runtime_data = _resolve_route_runtime(
        hass,
        call.data.get(ATTR_ENTRY_ID),
    )

    storage = runtime_data["route_storage"]

    config_entry = hass.config_entries.async_get_entry(entry_id)
    if config_entry is None:
        raise HomeAssistantError(
            f"Config entry not found: {entry_id}"
        )

    options = dict(config_entry.options)

    if not bool(options.get(CONF_OSRM_ENABLED, DEFAULT_OSRM_ENABLED)):
        raise ServiceValidationError(
            "OSRM route smoothing is disabled for this config entry."
        )

    osrm_url = str(
        options.get(CONF_OSRM_URL, DEFAULT_OSRM_URL) or ""
    ).strip().rstrip("/")

    if not osrm_url:
        raise ServiceValidationError(
            "No OSRM service URL is configured."
        )

    try:
        radius = float(
            options.get(
                CONF_OSRM_MATCH_RADIUS,
                DEFAULT_OSRM_MATCH_RADIUS,
            )
        )
    except (TypeError, ValueError) as error:
        raise ServiceValidationError(
            "The configured OSRM matching radius is invalid."
        ) from error

    route = await storage.async_load_latest_route()
    if not isinstance(route, dict):
        raise ServiceValidationError(
            "No stored route is available."
        )

    points = route.get("points")
    if not isinstance(points, list) or len(points) < 2:
        raise ServiceValidationError(
            "The latest route does not contain enough raw GPS points."
        )

    client = FordTriplogOSRMClient(
        hass,
        osrm_url,
        radius_meters=radius,
    )

    try:
        matched_route = await verified_osrm_match(
            client, points, url=osrm_url, radius=radius,
        )
    except RouteMatchRejected as error:
        raise ServiceValidationError(
            f"OSRM route rejected: {error}"
        ) from error
    except FordTriplogOSRMError as error:
        raise ServiceValidationError(
            f"OSRM route rebuild failed: {error}"
        ) from error


    # Preserve all original route metadata and raw points. Only replace/add
    # the optional matched_route block.
    await storage.async_save_route(
        trip_id=str(route.get("trip_id") or ""),
        source_type=str(route.get("source_type") or ""),
        points=points,
        status=str(route.get("status") or "completed"),
        created_at=route.get("created_at"),
        matched_route=matched_route,
        osrm_match_status=matched_route.get("coverage_status", "complete"),
        osrm_match_reason=matched_route.get("coverage_reason"),
    )

    _LOGGER.info(
        "Last route rebuilt with OSRM: trip_id=%s raw_points=%s "
        "matched_points=%s distance=%.1fm confidence=%s",
        route.get("trip_id"),
        len(points),
        len(geometry_coordinates(matched_route['geometry'])),
        matched_route['distance_m'],
        matched_route['confidence'],
    )

    return {
        "rebuilt": True,
        "trip_id": route.get("trip_id"),
        "raw_point_count": len(points),
        "matched_point_count": len(geometry_coordinates(matched_route['geometry'])),
        "distance_km": round(matched_route['distance_m'] / 1000.0, 3),
        "confidence": matched_route['confidence'],
        "matched_tracepoints": matched_route['matched_tracepoints'],
        "unmatched_tracepoints": matched_route['unmatched_tracepoints'],
        "radius_m": radius,
    }


async def async_register_services(hass: HomeAssistant) -> None:
    """Register Sunrise Ford Triplog service actions once."""

    if not hass.services.has_service(
        DOMAIN,
        SERVICE_UPDATE_JOURNEYS,
    ):

        async def handle_update_journeys(
            call: ServiceCall,
        ) -> dict[str, Any]:
            return await _async_execute_journey_maintenance(
                hass,
                call,
                operation="update",
            )

        hass.services.async_register(
            DOMAIN,
            SERVICE_UPDATE_JOURNEYS,
            handle_update_journeys,
            schema=JOURNEY_MAINTENANCE_SCHEMA,
            supports_response=True,
        )

        _LOGGER.debug(
            "Sunrise Ford Triplog service registered: %s.%s",
            DOMAIN,
            SERVICE_UPDATE_JOURNEYS,
        )

    if not hass.services.has_service(
        DOMAIN,
        SERVICE_REBUILD_JOURNEYS,
    ):

        rebuild_tasks: dict[int, asyncio.Task[Any]] = {}

        async def handle_rebuild_journeys(
            call: ServiceCall,
        ) -> dict[str, Any]:
            start_date = call.data.get(ATTR_START_DATE)
            end_date = call.data.get(ATTR_END_DATE)

            _validate_journey_date_range(
                start_date,
                end_date,
            )

            rebuilder = _resolve_journey_rebuilder(
                hass,
                call.data.get(ATTR_ENTRY_ID),
            )

            task_key = id(rebuilder)
            active_task = rebuild_tasks.get(task_key)

            if (
                (active_task is not None and not active_task.done())
                or rebuilder.is_running
            ):
                _LOGGER.warning(
                    "Journey rebuild request ignored because a rebuild is already running"
                )
                return {
                    "status": "already_running",
                    "mode": "rebuild",
                    "start_date": start_date.isoformat() if start_date else None,
                    "end_date": end_date.isoformat() if end_date else None,
                }

            async def _run_rebuild_background() -> None:
                try:
                    result = await rebuilder.async_rebuild_journeys(
                        start_date=start_date,
                        end_date=end_date,
                    )
                except asyncio.CancelledError:
                    _LOGGER.warning(
                        "Journey rebuild cancelled in background"
                    )
                    raise
                except Exception:
                    _LOGGER.exception(
                        "Journey rebuild failed in background"
                    )
                    return

                _LOGGER.info(
                    "Journey rebuild completed in background: %s",
                    result.to_dict(),
                )

            task = hass.async_create_task(_run_rebuild_background())
            rebuild_tasks[task_key] = task

            def _cleanup_rebuild_task(done_task: asyncio.Task[Any]) -> None:
                if rebuild_tasks.get(task_key) is done_task:
                    rebuild_tasks.pop(task_key, None)

            task.add_done_callback(_cleanup_rebuild_task)

            _LOGGER.info(
                "Journey rebuild started in background: start_date=%s end_date=%s",
                start_date,
                end_date,
            )

            return {
                "status": "started",
                "mode": "rebuild",
                "start_date": start_date.isoformat() if start_date else None,
                "end_date": end_date.isoformat() if end_date else None,
            }

        hass.services.async_register(
            DOMAIN,
            SERVICE_REBUILD_JOURNEYS,
            handle_rebuild_journeys,
            schema=JOURNEY_MAINTENANCE_SCHEMA,
            supports_response=True,
        )

        _LOGGER.debug(
            "Sunrise Ford Triplog service registered: %s.%s",
            DOMAIN,
            SERVICE_REBUILD_JOURNEYS,
        )

    if not hass.services.has_service(
        DOMAIN,
        SERVICE_DELETE_JOURNEYS,
    ):

        async def handle_delete_journeys(
            call: ServiceCall,
        ) -> dict[str, Any]:
            return await _async_execute_journey_maintenance(
                hass,
                call,
                operation="delete",
            )

        hass.services.async_register(
            DOMAIN,
            SERVICE_DELETE_JOURNEYS,
            handle_delete_journeys,
            schema=JOURNEY_MAINTENANCE_SCHEMA,
            supports_response=True,
        )

        _LOGGER.debug(
            "Sunrise Ford Triplog service registered: %s.%s",
            DOMAIN,
            SERVICE_DELETE_JOURNEYS,
        )

    if not hass.services.has_service(DOMAIN, SERVICE_EDIT_PAUSE):
        async def handle_edit_pause(call: ServiceCall) -> dict[str, Any]:
            return await _async_edit_pause(hass, call)
        hass.services.async_register(DOMAIN, SERVICE_EDIT_PAUSE, handle_edit_pause, schema=EDIT_PAUSE_SCHEMA, supports_response=True)

    if not hass.services.has_service(DOMAIN, SERVICE_CLEAR_PAUSE_EDIT):
        async def handle_clear_pause_edit(call: ServiceCall) -> dict[str, Any]:
            return await _async_clear_pause_edit(hass, call)
        hass.services.async_register(DOMAIN, SERVICE_CLEAR_PAUSE_EDIT, handle_clear_pause_edit, schema=CLEAR_PAUSE_EDIT_SCHEMA, supports_response=True)

    if not hass.services.has_service(DOMAIN, SERVICE_REBUILD_LAST_ROUTE):
        async def handle_rebuild_last_route(
            call: ServiceCall,
        ) -> dict[str, Any]:
            return await _async_rebuild_last_route(hass, call)

        hass.services.async_register(
            DOMAIN,
            SERVICE_REBUILD_LAST_ROUTE,
            handle_rebuild_last_route,
            schema=REBUILD_LAST_ROUTE_SCHEMA,
            supports_response=True,
        )

        _LOGGER.debug(
            "Sunrise Ford Triplog service registered: %s.%s",
            DOMAIN,
            SERVICE_REBUILD_LAST_ROUTE,
        )
