"""
Sunrise Ford Triplog

Track your Ford.

Configuration Flow.

Version: 2.7.0-beta.5-r4
Phase: 2.6 final release
Build: 27004
Release: Beta 5 / Release 4


"""

from __future__ import annotations

from .date_input import parse_user_date, normalize_user_date

import logging

from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.components.file_upload import process_uploaded_file
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import selector
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.helpers.network import NoURLAvailableError, get_url
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from .currency import CONF_DEFAULT_CURRENCY, EUROPEAN_CURRENCIES, is_currency_code
from .user_place_storage import (
    FordTriplogUserPlaceStorage,
    DEFAULT_USER_PLACE_RADIUS_M,
    UserPlaceDuplicateError,
)
from .receipt_storage import FordTriplogReceiptStorage
from .ocr_client import (
    FordTriplogOCRAuthenticationError,
    FordTriplogOCRClient,
    FordTriplogOCRConnectionError,
    FordTriplogOCRResponseError,
)
from .osrm_client import (
    FordTriplogOSRMClient,
    FordTriplogOSRMConnectionError,
    FordTriplogOSRMResponseError,
)

from .export import FordTriplogExporter
from .database import FordTriplogDatabase
from .route_rebuilder import FordTriplogRouteRebuilder
from .vehicle_financing import FordTriplogVehicleFinancingStorage, calculate_leasing_summary
from .vehicle_document import FordTriplogVehicleDocumentStorage, extract_vehicle_registration_fields, render_vehicle_registration_png
from .vehicle_warranty import FordTriplogVehicleWarrantyStorage, warranty_end_date
from .vehicle_insurance import FordTriplogVehicleInsuranceStorage, extract_insurance_fields
from .vehicle_tax import FordTriplogVehicleTaxStorage
from .vehicle_expense import FordTriplogVehicleExpenseStorage
from .expense_receipt_parser import (
    extract_expense_fields,
    compare_receipt_registration,
)
from .expense_dialog import expense_sort_key, format_expense_choice
from .financing_document import (
    FordTriplogFinancingDocumentStorage,
    extract_financing_fields,
    extract_pdf_text,
    render_pdf_page_png,
)

from .vehicle_identity import (
    FordTriplogVehicleIdentity,
    async_detect_vehicle_identity,
)
from .vehicle_context import (
    get_selected_vehicle_id,
    get_vehicle_runtime,
    iter_vehicle_runtimes,
    set_selected_vehicle_id,
)

from .const import (
    CONF_IGNITION,
    CONF_ODOMETER,
    CONF_SMART_TRIP,
    CONF_SMART_TRIP_TIMEOUT,
    CONF_TRACKER,
    CONF_VEHICLE_ID,
    CONF_VEHICLE_NAME,
    CONF_VEHICLE_TEST_ALIAS,
    CONF_VEHICLE_ALIAS_OF,
    CONF_ROUTE_TRACKER_ENABLED,
    CONF_ROUTE_SOURCE_TYPE,
    CONF_ROUTE_LATITUDE_ENTITY,
    CONF_ROUTE_LONGITUDE_ENTITY,
    CONF_ROUTE_GEOCODED_ENTITY,
    CONF_ROUTE_DEVICE_TRACKER_ENTITY,
    CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY,
    ROUTE_SOURCE_ABRP,
    ROUTE_SOURCE_HA_GEOCODED,
    ROUTE_SOURCE_HA_DEVICE_TRACKER,
    CONF_OSRM_ENABLED,
    CONF_OSRM_URL,
    CONF_OSRM_MATCH_RADIUS,
    CONF_OSRM_MIN_TRIP_DISTANCE_KM,
    DEFAULT_OSRM_ENABLED,
    DEFAULT_OSRM_URL,
    DEFAULT_OSRM_MATCH_RADIUS,
    DEFAULT_OSRM_MIN_TRIP_DISTANCE_KM,
    CONF_JOURNEY_HOME_ZONE,
    CONF_JOURNEY_HOME_TIMEOUT,
    CONF_JOURNEY_MAX_GAP_HOURS,
    DEFAULT_JOURNEY_HOME_ZONE,
    DEFAULT_JOURNEY_HOME_TIMEOUT,
    DEFAULT_JOURNEY_MAX_GAP_HOURS,
    DOMAIN,
    NAME,
    STORAGE_DIR,
    VERSION as FORD_TRIPLOG_VERSION,
)


CONF_CREATE_TEST_VEHICLE = "create_test_vehicle"
CONF_STANDALONE_TEST_VEHICLE = "standalone_test_vehicle"
CONF_RECOVERY_VEHICLE = "recovery_vehicle"
CONF_RECOVERY_CONFIRM = "recovery_confirm"

CONF_USER_PLACE_SELECTION = "user_place_selection"
CONF_USER_PLACE_NAME = "name"
CONF_USER_PLACE_CATEGORY = "category"
CONF_USER_PLACE_DESCRIPTION = "description"
CONF_USER_PLACE_LATITUDE = "latitude"
CONF_USER_PLACE_LONGITUDE = "longitude"
CONF_USER_PLACE_RADIUS = "radius_m"
CONF_USER_PLACE_ICON = "icon"
CONF_USER_PLACE_ACTION = "action"
USER_PLACE_BACK = "__back__"
USER_PLACE_ACTION_SAVE = "save"
USER_PLACE_ACTION_DELETE = "delete"
USER_PLACE_ACTION_BACK = "back"

USER_PLACE_ICONS = (
    ("", "place_icon_none"),
    ("mdi:briefcase", "place_icon_work"),
    ("mdi:office-building", "place_icon_office"),
    ("mdi:cart", "place_icon_shopping"),
    ("mdi:store", "place_icon_store"),
    ("mdi:silverware-fork-knife", "place_icon_restaurant"),
    ("mdi:coffee", "place_icon_cafe"),
    ("mdi:account-tie", "place_icon_customer"),
    ("mdi:home", "place_icon_home"),
    ("mdi:walk", "place_icon_leisure"),
    ("mdi:run", "place_icon_sport"),
    ("mdi:parking", "place_icon_parking"),
    ("mdi:bed", "place_icon_overnight"),
    ("mdi:map-marker", "place_icon_other"),
)
USER_PLACE_CATEGORIES = (
    "place_icon_work",
    "place_icon_shopping",
    "place_icon_leisure",
    "place_icon_restaurant",
    "place_icon_customer",
    "place_category_family",
    "place_icon_sport",
    "place_icon_parking",
    "place_icon_overnight",
)


def _user_place_icon_options(ui_text: dict[str, str]) -> list[selector.SelectOptionDict]:
    """Return the translated icon choices for user-defined places."""
    return [
        selector.SelectOptionDict(value=icon, label=ui_text[key])
        for icon, key in USER_PLACE_ICONS
    ]

CONF_PAUSE_SELECTION = "pause_selection"
CONF_PAUSE_CATEGORY = "category"
CONF_PAUSE_TITLE = "title"
CONF_PAUSE_NOTE = "note"
CONF_PAUSE_LOCATION = "location"
CONF_PAUSE_COST_TOTAL = "cost_total"
CONF_PAUSE_CURRENCY = "currency"
CONF_PAUSE_ACTION = "action"

PAUSE_ACTION_SAVE = "save"
PAUSE_ACTION_CLEAR = "clear"
PAUSE_ACTION_BACK = "back"
SELECTION_BACK = "__back__"

CONF_RECEIPT_TARGET_TYPE = "target_type"
CONF_RECEIPT_TARGET = "target"
CONF_RECEIPT_FILE = "receipt_file"
CONF_RECEIPT_NOTE = "note"
CONF_RECEIPT_SELECTION = "receipt_selection"
CONF_RECEIPT_OCR_SELECTION = "receipt_ocr_selection"
CONF_RECEIPT_LIST_SELECTION = "receipt_list_selection"
CONF_OCR_ENABLED = "ocr_enabled"
CONF_OCR_URL = "ocr_url"
CONF_OCR_API_KEY = "ocr_api_key"
CONF_OCR_TIMEOUT = "ocr_timeout"
CONF_RECEIPT_DETAIL_ACTION = "receipt_detail_action"
RECEIPT_DETAIL_OPEN = "open"
RECEIPT_DETAIL_DELETE = "delete"
RECEIPT_DETAIL_BACK = "back"
RECEIPT_TARGET_PAUSE = "pause"

CONF_EXPORT_START_DATE = "start_date"
CONF_EXPORT_END_DATE = "end_date"
CONF_VEHICLE_CONTEXT = "vehicle_context"


_LOGGER = logging.getLogger(__name__)

def _ford_triplog_entities(hass, domains: set[str] | None = None) -> list[str]:
    """Return Sunrise Ford Triplog entities that must not be selectable as inputs."""
    registry = er.async_get(hass)
    return sorted(
        entry.entity_id
        for entry in registry.entities.values()
        if entry.platform == DOMAIN
        and (domains is None or entry.domain in domains)
    )


def _contains_ford_triplog_input(
    hass,
    values: dict[str, Any],
    keys: tuple[str, ...],
) -> bool:
    """Return whether submitted input references a Sunrise Ford Triplog entity."""
    registry = er.async_get(hass)
    for key in keys:
        entity_id = values.get(key)
        if not entity_id:
            continue
        entry = registry.async_get(str(entity_id))
        if entry is not None and entry.platform == DOMAIN:
            return True
    return False

class FordTriplogConfigFlow(
    config_entries.ConfigFlow,
    domain=DOMAIN,
):
    """Handle Sunrise Ford Triplog configuration."""

    VERSION = 1
    INTEGRATION_VERSION = FORD_TRIPLOG_VERSION

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: ConfigEntry,
    ) -> OptionsFlow:
        """Return the options flow."""
        return FordTriplogOptionsFlow(config_entry)

    def _find_configured_vehicle_entry(
        self,
        identity: FordTriplogVehicleIdentity,
    ) -> ConfigEntry | None:
        """Return an already configured primary vehicle with this identity."""

        wanted_vin = str(identity.vin or "").strip().upper()
        wanted_unique = identity.unique_key

        for entry in self.hass.config_entries.async_entries(DOMAIN):
            if wanted_unique and entry.unique_id == wanted_unique:
                return entry

            runtime = self.hass.data.get(DOMAIN, {}).get(entry.entry_id, {})
            if not isinstance(runtime, dict):
                continue

            runtime_identity = runtime.get("vehicle_identity")
            runtime_vehicle = runtime.get("vehicle") or {}
            current_vin = str(
                getattr(runtime_identity, "vin", None)
                or runtime_vehicle.get("vin")
                or ""
            ).strip().upper()
            if wanted_vin and current_vin == wanted_vin:
                # Ignore an already-created test alias. The duplicate prompt
                # refers to the primary physical vehicle.
                if bool((entry.data or {}).get(CONF_VEHICLE_TEST_ALIAS, False)):
                    continue
                return entry

        return None

    @staticmethod
    def _source_display_name(source: str | None) -> str:
        """Return a concise source label for config-entry titles."""

        value = str(source or "").strip()
        normalized = value.lower()
        if normalized == "fordconnect_query":
            return "Ford Connect"
        if normalized == "fordpass":
            return "FordPass"
        return value or "Source"

    async def _async_create_vehicle_entry(
        self,
        user_input: dict[str, Any],
        identity: FordTriplogVehicleIdentity,
        *,
        test_alias: bool = False,
        alias_of_vehicle_id: int | None = None,
    ) -> ConfigFlowResult:
        """Create one Sunrise Ford Triplog vehicle ConfigEntry."""

        entry_data = dict(user_input)

        detected_name = str(identity.name or identity.model or "").strip()
        source_label = self._source_display_name(identity.source)

        if test_alias:
            entry_data[CONF_VEHICLE_TEST_ALIAS] = True
            if alias_of_vehicle_id is not None:
                entry_data[CONF_VEHICLE_ALIAS_OF] = int(alias_of_vehicle_id)

            if detected_name:
                entry_data.setdefault(
                    CONF_VEHICLE_NAME,
                    f"{detected_name} ({source_label})",
                )

            stable_source = str(identity.source or "source").strip().lower()
            stable_device = str(
                identity.device_id
                or identity.entity_id
                or "vehicle"
            ).strip().lower()
            vin_part = str(identity.vin or "unknown").strip().lower()
            unique_id = f"vehicle-test:{vin_part}:{stable_source}:{stable_device}"
        else:
            if detected_name:
                entry_data.setdefault(CONF_VEHICLE_NAME, detected_name)
            unique_id = (
                f"standalone-test:{entry_data['standalone_test_id']}"
                if entry_data.get(CONF_STANDALONE_TEST_VEHICLE)
                else identity.unique_key or (
                    f"entity:{str(user_input.get(CONF_IGNITION) or '').lower()}"
                )
            )

        await self.async_set_unique_id(unique_id)
        self._abort_if_unique_id_configured()

        configured_name = str(
            entry_data.get(CONF_VEHICLE_NAME)
            or detected_name
            or NAME
        ).strip()
        title = f"{NAME} – {configured_name}" if configured_name else NAME
        return self.async_create_entry(title=title, data=entry_data)

    async def _async_available_recovery_snapshots(self) -> list[dict[str, Any]]:
        """Return stored vehicle configurations not owned by a ConfigEntry."""

        base_path = Path(self.hass.config.path(".storage", STORAGE_DIR))
        db_path = base_path / f"{DOMAIN}.db"
        if not db_path.exists():
            return []

        database = FordTriplogDatabase(self.hass, base_path, 1)
        snapshots = await database.async_list_config_snapshots()

        configured_vehicle_ids: set[int] = set()
        configured_unique_ids: set[str] = set()
        for entry in self.hass.config_entries.async_entries(DOMAIN):
            merged = {**entry.data, **entry.options}
            raw_vehicle_id = merged.get(CONF_VEHICLE_ID)
            try:
                configured_vehicle_ids.add(int(raw_vehicle_id))
            except (TypeError, ValueError):
                if entry.unique_id in (None, DOMAIN):
                    configured_vehicle_ids.add(1)
            if entry.unique_id:
                configured_unique_ids.add(str(entry.unique_id))

        return [
            snapshot
            for snapshot in snapshots
            if int(snapshot.get("vehicle_id") or 0)
            not in configured_vehicle_ids
            and (
                not snapshot.get("entry_unique_id")
                or str(snapshot.get("entry_unique_id"))
                not in configured_unique_ids
            )
        ]

    @staticmethod
    def _recovery_snapshot_label(snapshot: dict[str, Any]) -> str:
        """Return a concise human-readable recovery selector label."""

        vehicle_id = int(snapshot.get("vehicle_id") or 0)
        name = str(
            snapshot.get("name")
            or snapshot.get("model")
            or snapshot.get("entry_title")
            or f"Vehicle {vehicle_id}"
        ).strip()
        vin = str(snapshot.get("vin") or "").strip()
        source = FordTriplogConfigFlow._source_display_name(
            snapshot.get("source")
        )
        parts = [name]
        if vin:
            parts.append(vin)
        if source:
            parts.append(source)
        parts.append(f"ID {vehicle_id}")
        return " · ".join(parts)

    async def async_step_user(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Offer recovery when an unclaimed vehicle snapshot exists."""

        if user_input is not None:
            return await self.async_step_new_vehicle(user_input)

        snapshots = await self._async_available_recovery_snapshots()
        if snapshots:
            self._recovery_snapshots = {
                str(snapshot["vehicle_id"]): snapshot
                for snapshot in snapshots
            }
            return self.async_show_menu(
                step_id="user",
                menu_options=[
                    "recover_vehicle",
                    "new_vehicle",
                ],
            )

        return await self.async_step_new_vehicle()

    async def async_step_new_vehicle(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle normal configuration of a new vehicle."""

        errors: dict[str, str] = {}
        if user_input is not None:
            if not user_input.get(CONF_STANDALONE_TEST_VEHICLE, False) and any(
                not user_input.get(key) for key in (CONF_IGNITION, CONF_ODOMETER, CONF_TRACKER)
            ):
                errors["base"] = "missing_vehicle_sources"
                return self.async_show_form(step_id="new_vehicle", data_schema=self._build_schema(), errors=errors)
            if _contains_ford_triplog_input(
                self.hass,
                user_input,
                (CONF_IGNITION, CONF_ODOMETER, CONF_TRACKER),
            ):
                errors["base"] = "ford_triplog_entity_not_allowed"
            else:
                if user_input.get(CONF_STANDALONE_TEST_VEHICLE, False):
                    # No real vehicle source or VIN is needed for a sandbox entry.
                    # A random UUID gives every test vehicle its own DB identity.
                    from uuid import uuid4
                    test_data = dict(user_input)
                    test_data[CONF_VEHICLE_NAME] = f"TEST Vehicle {uuid4().hex[:6]}"
                    test_data["standalone_test_id"] = uuid4().hex
                    identity = async_detect_vehicle_identity(self.hass, {})
                    return await self._async_create_vehicle_entry(test_data, identity)
                identity = async_detect_vehicle_identity(
                    self.hass,
                    user_input,
                )
                duplicate = self._find_configured_vehicle_entry(identity)
                if duplicate is not None and identity.vin:
                    self._pending_vehicle_input = dict(user_input)
                    self._pending_vehicle_identity = identity
                    self._pending_duplicate_entry_id = duplicate.entry_id
                    return await self.async_step_duplicate_vehicle()

                return await self._async_create_vehicle_entry(
                    user_input,
                    identity,
                )

        return self.async_show_form(
            step_id="new_vehicle",
            data_schema=self._build_schema(),
            errors=errors,
        )

    async def async_step_recover_vehicle(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select a stored vehicle configuration for recovery."""

        snapshots = await self._async_available_recovery_snapshots()
        snapshot_map = {
            str(snapshot["vehicle_id"]): snapshot
            for snapshot in snapshots
        }
        self._recovery_snapshots = snapshot_map

        if not snapshot_map:
            return await self.async_step_new_vehicle()

        errors: dict[str, str] = {}
        if user_input is not None:
            selected = str(user_input.get(CONF_RECOVERY_VEHICLE) or "")
            snapshot = snapshot_map.get(selected)
            if snapshot is None:
                errors["base"] = "recovery_snapshot_missing"
            else:
                self._pending_recovery_snapshot = snapshot
                return await self.async_step_recover_vehicle_confirm()

        options = [
            selector.SelectOptionDict(
                value=vehicle_id,
                label=self._recovery_snapshot_label(snapshot),
            )
            for vehicle_id, snapshot in snapshot_map.items()
        ]

        return self.async_show_form(
            step_id="recover_vehicle",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_RECOVERY_VEHICLE,
                        default=options[0]["value"],
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=options,
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
            errors=errors,
        )

    async def async_step_recover_vehicle_confirm(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Confirm and recreate a ConfigEntry from its SQLite snapshot."""

        snapshot = getattr(self, "_pending_recovery_snapshot", None)
        if not isinstance(snapshot, dict):
            return await self.async_step_recover_vehicle()

        vehicle_id = int(snapshot.get("vehicle_id") or 0)
        if vehicle_id < 1:
            return self.async_abort(reason="recovery_snapshot_missing")

        if user_input is not None:
            if not bool(user_input.get(CONF_RECOVERY_CONFIRM, False)):
                self._pending_recovery_snapshot = None
                return await self.async_step_user()

            recovered_data = dict(snapshot.get("data") or {})
            recovered_data.update(dict(snapshot.get("options") or {}))
            recovered_data[CONF_VEHICLE_ID] = vehicle_id

            recovered_name = str(
                recovered_data.get(CONF_VEHICLE_NAME)
                or snapshot.get("name")
                or snapshot.get("model")
                or ""
            ).strip()
            if recovered_name:
                recovered_data[CONF_VEHICLE_NAME] = recovered_name

            unique_id = str(
                snapshot.get("entry_unique_id")
                or (
                    f"vehicle:{str(snapshot.get('vin')).strip().lower()}"
                    if snapshot.get("vin")
                    else ""
                )
            ).strip()
            if unique_id:
                await self.async_set_unique_id(unique_id)
                self._abort_if_unique_id_configured()

            title = str(snapshot.get("entry_title") or "").strip()
            if not title:
                title = (
                    f"{NAME} – {recovered_name}"
                    if recovered_name
                    else NAME
                )

            _LOGGER.warning(
                "Recovering Sunrise Ford Triplog ConfigEntry from SQLite snapshot: "
                "vehicle_id=%s vin=%s snapshot_build=%s",
                vehicle_id,
                snapshot.get("vin") or "unknown",
                snapshot.get("integration_build") or "unknown",
            )
            self._pending_recovery_snapshot = None
            return self.async_create_entry(
                title=title,
                data=recovered_data,
            )

        return self.async_show_form(
            step_id="recover_vehicle_confirm",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_RECOVERY_CONFIRM,
                        default=False,
                    ): selector.BooleanSelector(),
                }
            ),
            description_placeholders={
                "vehicle": self._recovery_snapshot_label(snapshot),
                "vin": str(snapshot.get("vin") or "—"),
                "source": self._source_display_name(snapshot.get("source")),
                "updated_at": str(snapshot.get("updated_at") or "—"),
                "snapshot_version": str(
                    snapshot.get("integration_version") or "—"
                ),
                "snapshot_build": str(
                    snapshot.get("integration_build") or "—"
                ),
            },
        )

    async def async_step_duplicate_vehicle(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle an already configured VIN."""

        pending_input = getattr(self, "_pending_vehicle_input", None)
        identity = getattr(self, "_pending_vehicle_identity", None)
        duplicate_entry_id = getattr(self, "_pending_duplicate_entry_id", None)
        duplicate_entry = (
            self.hass.config_entries.async_get_entry(duplicate_entry_id)
            if duplicate_entry_id
            else None
        )

        if not isinstance(pending_input, dict) or not isinstance(
            identity,
            FordTriplogVehicleIdentity,
        ):
            return self.async_abort(reason="duplicate_vehicle_context_lost")

        existing_vehicle_id = None
        existing_name = duplicate_entry.title if duplicate_entry is not None else NAME
        if duplicate_entry is not None:
            try:
                existing_vehicle_id = int(
                    (duplicate_entry.data or {}).get(CONF_VEHICLE_ID)
                )
            except (TypeError, ValueError):
                existing_vehicle_id = None

        if existing_vehicle_id is None and duplicate_entry is not None:
            runtime = self.hass.data.get(DOMAIN, {}).get(
                duplicate_entry.entry_id,
                {},
            )
            try:
                existing_vehicle_id = int(runtime.get("vehicle_id"))
            except (TypeError, ValueError, AttributeError):
                existing_vehicle_id = None

        if user_input is not None:
            if not bool(user_input.get(CONF_CREATE_TEST_VEHICLE, False)):
                return self.async_abort(
                    reason="vehicle_already_configured",
                    description_placeholders={
                        "vehicle": existing_name,
                    },
                )

            result = await self._async_create_vehicle_entry(
                pending_input,
                identity,
                test_alias=True,
                alias_of_vehicle_id=existing_vehicle_id,
            )
            self._pending_vehicle_input = None
            self._pending_vehicle_identity = None
            self._pending_duplicate_entry_id = None
            return result

        return self.async_show_form(
            step_id="duplicate_vehicle",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_CREATE_TEST_VEHICLE,
                        default=False,
                    ): selector.BooleanSelector(),
                }
            ),
            description_placeholders={
                "vin": str(identity.vin or "—"),
                "vehicle": existing_name,
                "source": self._source_display_name(identity.source),
            },
        )

    def _build_schema(self) -> vol.Schema:
        """Return configuration schema."""
        blocked_sensors = _ford_triplog_entities(self.hass, {"sensor"})
        blocked_trackers = _ford_triplog_entities(self.hass, {"device_tracker"})

        # Optional selectors for all source entities. Normal vehicles are
        # validated below; standalone test vehicles need no source entities.
        return vol.Schema(
            {
                vol.Required(CONF_STANDALONE_TEST_VEHICLE, default=False): selector.BooleanSelector(),
                vol.Optional(CONF_IGNITION): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="sensor", exclude_entities=blocked_sensors)
                ),
                vol.Optional(CONF_ODOMETER): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="sensor", exclude_entities=blocked_sensors)
                ),
                vol.Optional(CONF_TRACKER): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="device_tracker", exclude_entities=blocked_trackers)
                ),
                vol.Required(CONF_SMART_TRIP, default=True): selector.BooleanSelector(),
                vol.Required(CONF_SMART_TRIP_TIMEOUT, default=300): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=30,
                        max=900,
                        step=10,
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
            }
        )


def _financing_add_months_iso(start_date: str, months: int) -> str:
    """Return ISO date after adding whole calendar months."""
    import calendar
    from datetime import date as _date
    value = parse_user_date(start_date)
    total = value.year * 12 + (value.month - 1) + int(months)
    year, month0 = divmod(total, 12)
    month = month0 + 1
    day = min(value.day, calendar.monthrange(year, month)[1])
    return _date(year, month, day).isoformat()


class FordTriplogOptionsFlow(OptionsFlow):
    """Sunrise Ford Triplog options."""

    def __init__(self, config_entry: ConfigEntry) -> None:
        """Initialize options flow."""

        self._config_entry = config_entry
        self._options = {
            **config_entry.data,
            **config_entry.options,
        }
        self._user_place_storage: FordTriplogUserPlaceStorage | None = None
        self._selected_user_place: dict[str, Any] | None = None
        self._journey_result: dict[str, str] = {}
        self._route_result: dict[str, str] = {}
        self._selected_pause_journey_id: str | None = None
        self._selected_pause_id: str | None = None
        self._pause_result: dict[str, str] = {}
        self._pause_translations: dict[str, str] | None = None
        self._receipt_target_type: str | None = None
        self._receipt_result: dict[str, str] = {}
        self._selected_receipt_id: str | None = None
        self._selected_receipt_url: str | None = None
        self._receipt_ocr_result: dict[str, str] = {}
        self._ocr_connection_result: dict[str, str] = {}
        self._osrm_connection_result: dict[str, str] = {}
        self._ui_translations: dict[str, str] | None = None
        self._route_tracker_draft: dict[str, Any] = {}
        self._export_result: dict[str, str] = {}
        self._selected_export_url: str | None = None
        self._export_kind: str = "trips"
        self._vehicle_context_id: int | None = None
        self._vehicle_financing_storage: FordTriplogVehicleFinancingStorage | None = None
        self._selected_financing_id: int | None = None
        self._financing_prefill: dict[str, Any] = {}
        self._financing_document: dict[str, Any] = {}
        self._selected_financing_document_url: str | None = None
        self._vehicle_registration_prefill: dict[str, Any] = {}
        self._vehicle_registration_document: dict[str, Any] = {}
        self._selected_vehicle_document_url: str | None = None
        self._vehicle_insurance_storage: FordTriplogVehicleInsuranceStorage | None = None
        self._vehicle_tax_storage: FordTriplogVehicleTaxStorage | None = None
        self._vehicle_expense_storage: FordTriplogVehicleExpenseStorage | None = None
        self._selected_expense_id: int | None = None
        self._expense_group: str | None = None
        self._expense_prefill: dict[str, Any] = {}
        self._expense_recognition_status: str = ""
        self._expense_receipt_plate: str = ""
        self._expense_receipt_model: str = ""
        self._selected_insurance_id: int | None = None
        self._insurance_prefill: dict[str, Any] = {}

    def _origin_vehicle_id(self) -> int:
        """Return the vehicle id of the ConfigEntry that opened this flow."""

        runtime_data = self.hass.data.get(DOMAIN, {}).get(
            self._config_entry.entry_id,
            {},
        )
        raw_vehicle_id = (
            runtime_data.get("vehicle_id")
            or self._config_entry.options.get(CONF_VEHICLE_ID)
            or self._config_entry.data.get(CONF_VEHICLE_ID)
            or 1
        )
        try:
            vehicle_id = int(raw_vehicle_id)
        except (TypeError, ValueError):
            vehicle_id = 1
        return max(1, vehicle_id)

    def _ensure_vehicle_context_id(self) -> int:
        """Return the vehicle context locked to this options flow.

        The shared dashboard selector initializes a new options flow, but once
        the flow has started its vehicle must remain stable. Otherwise a
        dashboard/context change can make an already selected trip or
        receipt resolve against another vehicle runtime.
        """

        if self._vehicle_context_id is not None:
            selected = int(self._vehicle_context_id)
            if get_vehicle_runtime(self.hass, selected) is not None:
                return selected
            self._vehicle_context_id = None

        selected = get_selected_vehicle_id(
            self.hass,
            fallback=self._origin_vehicle_id(),
        )
        self._vehicle_context_id = int(selected or self._origin_vehicle_id())
        return self._vehicle_context_id

    def _get_context_runtime_data(self) -> dict[str, Any]:
        """Return runtime data for the currently selected vehicle context."""

        vehicle_id = self._ensure_vehicle_context_id()
        resolved = get_vehicle_runtime(self.hass, vehicle_id)
        if resolved is None:
            runtime_data = self.hass.data.get(DOMAIN, {}).get(
                self._config_entry.entry_id,
                {},
            )
            if not isinstance(runtime_data, dict):
                raise HomeAssistantError("Vehicle runtime is not initialized")
            return runtime_data
        return resolved[1]

    def _get_context_entry_id(self) -> str:
        """Return the ConfigEntry id for the selected vehicle context."""

        vehicle_id = self._ensure_vehicle_context_id()
        resolved = get_vehicle_runtime(self.hass, vehicle_id)
        if resolved is None:
            return self._config_entry.entry_id
        return resolved[0]

    def _get_context_config_entry(self) -> ConfigEntry:
        """Return the ConfigEntry that owns the selected vehicle."""

        entry_id = self._get_context_entry_id()
        entry = self.hass.config_entries.async_get_entry(entry_id)
        if entry is None:
            raise HomeAssistantError("Vehicle ConfigEntry is not available")
        return entry

    def _get_context_config(self) -> dict[str, Any]:
        """Return merged data/options for the selected vehicle."""

        runtime_data = self._get_context_runtime_data()
        runtime_config = runtime_data.get("config")
        if isinstance(runtime_config, dict):
            return dict(runtime_config)

        entry = self._get_context_config_entry()
        return {**entry.data, **entry.options}

    def _context_vehicle_name(self) -> str:
        """Return the display name of the currently selected vehicle."""

        vehicle_id = self._ensure_vehicle_context_id()
        runtime_data = self._get_context_runtime_data()
        vehicle = runtime_data.get("vehicle") or {}
        config = self._get_context_config()
        entry = self._get_context_config_entry()
        return str(
            config.get(CONF_VEHICLE_NAME)
            or vehicle.get("name")
            or vehicle.get("model")
            or entry.title
            or f"Vehicle {vehicle_id}"
        )

    def _vehicle_context_options(self) -> list[selector.SelectOptionDict]:
        """Return loaded vehicles as selector options."""

        options: list[selector.SelectOptionDict] = []
        for vehicle_id, entry_id, runtime_data in iter_vehicle_runtimes(self.hass):
            vehicle = runtime_data.get("vehicle") or {}
            config = runtime_data.get("config") or {}
            entry = self.hass.config_entries.async_get_entry(entry_id)
            label = str(
                config.get(CONF_VEHICLE_NAME)
                or vehicle.get("name")
                or vehicle.get("model")
                or (entry.title if entry is not None else "")
                or f"Vehicle {vehicle_id}"
            )
            vin = str(vehicle.get("vin") or "").strip()
            if vin:
                label = f"{label} · {vin}"
            options.append(
                selector.SelectOptionDict(
                    value=str(vehicle_id),
                    label=label,
                )
            )

        if not options:
            vehicle_id = self._origin_vehicle_id()
            options.append(
                selector.SelectOptionDict(
                    value=str(vehicle_id),
                    label=f"Vehicle {vehicle_id}",
                )
            )
        return options

    def _reset_vehicle_context_state(self) -> None:
        """Clear selections that must never leak between vehicles."""

        self._selected_pause_journey_id = None
        self._selected_pause_id = None
        self._selected_receipt_id = None
        self._route_tracker_draft = {}
        self._user_place_storage = None
        self._vehicle_financing_storage = None
        self._vehicle_insurance_storage = None
        self._vehicle_tax_storage = None
        self._vehicle_expense_storage = None

    async def async_step_init(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the Sunrise Ford Triplog options menu."""

        vehicle_id = self._ensure_vehicle_context_id()
        return self.async_show_menu(
            step_id="init",
            menu_options=[
                "vehicle_context",
                "settings",
                "journey_management",
                "route_management",
                "pause_management",
                "costs_management",
                "vehicle_data_management",
                "export",
                "user_places",
            ],
            description_placeholders={
                "vehicle_name": self._context_vehicle_name(),
                "vehicle_id": str(vehicle_id),
            },
        )

    async def async_step_vehicle_context(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select the vehicle used by vehicle-specific manual actions."""

        errors: dict[str, str] = {}
        options = self._vehicle_context_options()
        current_id = self._ensure_vehicle_context_id()

        if user_input is not None:
            try:
                selected_id = int(user_input.get(CONF_VEHICLE_CONTEXT))
                set_selected_vehicle_id(self.hass, selected_id)
            except (TypeError, ValueError):
                errors["base"] = "vehicle_context_invalid"
            else:
                self._vehicle_context_id = selected_id
                self._reset_vehicle_context_state()
                return await self.async_step_init()

        valid_values = {str(option["value"]) for option in options}
        default_value = str(current_id)
        if default_value not in valid_values:
            default_value = str(options[0]["value"])

        return self.async_show_form(
            step_id="vehicle_context",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_VEHICLE_CONTEXT,
                        default=default_value,
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=options,
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
            errors=errors,
            description_placeholders={
                "vehicle_name": self._context_vehicle_name(),
                "vehicle_id": str(current_id),
            },
        )


    async def _async_get_ui_translations(self) -> dict[str, str]:
        """Load shared Sunrise Ford Triplog UI translations once."""

        if self._ui_translations is not None:
            return self._ui_translations

        translations = await async_get_translations(
            self.hass,
            self.hass.config.language,
            "common",
            {DOMAIN},
        )

        defaults = {
            "receipt": "Receipt",
            "receipt_none": "No receipt available",
            "receipt_status_not_started": "Not started",
            "receipt_status_queued": "Queued",
            "receipt_status_running": "Running",
            "receipt_status_completed": "Completed",
            "receipt_status_failed": "Failed",
            "receipt_status_unread": "Not read yet",
            "receipt_status_ocr_completed": "OCR completed",
            "receipt_text_none": "No text detected.",
            "receipt_open_browser": "Open receipt in browser",
            "receipt_back_list": "Back to receipt list",
            "receipt_delete": "Delete receipt",
            "receipt_upload_ocr_enabled": (
                "enabled – receipt will be analysed automatically"
            ),
            "receipt_upload_ocr_disabled": (
                "disabled – receipt will only be stored"
            ),
            "ocr_enabled": "enabled",
            "ocr_disabled": "disabled",
            "ocr_service_disabled": "OCR disabled",
            "ocr_pdf_first_page": "First page only",
            "ocr_pdf_all_pages": "All pages / not specified",
            "operation_completed": "Operation completed",
            "selection_back": "← Back",
            "selection_back_de": "← Back",
            "selection_back_pl": "← Back",
            "document_pdf": "PDF document",
            "document_image": "Image file",
            "document_generic": "Document",
            "receipt_more": "more",
            "export_all_data": "all data",
            "export_from": "from {date}",
            "export_until": "until {date}",
            "export_range": "{start} to {end}",
            "place_icon_none": "No icon",
            "place_icon_work": "Work",
            "place_icon_office": "Office",
            "place_icon_shopping": "Shopping",
            "place_icon_store": "Store",
            "place_icon_restaurant": "Restaurant",
            "place_icon_cafe": "Café",
            "place_icon_customer": "Customer",
            "place_icon_home": "Home",
            "place_icon_leisure": "Leisure",
            "place_icon_sport": "Sport",
            "place_icon_parking": "Parking",
            "place_icon_overnight": "Overnight stay",
            "place_icon_other": "Other place",
            "place_category_family": "Family",
            "place_action_save": "Save",
            "place_action_delete": "Delete",
            "place_action_back": "Back",
            "route_export_gps_points": "{count} GPS points",
            "route_export_routes": "{count} routes",
            "route_export_none": "No stored routes available",
            "contract_ocr_enabled": "OCR enabled – detected values are suggested.",
            "contract_ocr_disabled": "OCR is disabled – the contract is saved and the values are entered manually.",
            "financing_main_contract": "Main contract",
            "insurance_import_note": "Insurance import",
            "insurance_doc_policy": "Policy",
            "insurance_doc_invoice": "Premium invoice",
            "insurance_doc_other": "Other insurance document",
            "frequency_monthly": "Monthly",
            "frequency_quarterly": "Quarterly",
            "frequency_semiannual": "Semi-annually",
            "frequency_annual": "Annually",
            "frequency_single": "One-time",
            "frequency_individual": "Custom",
            "warranty_vehicle": "Vehicle",
            "warranty_end_pending": "calculated from first registration + years",
            "value_not_stored": "not stored",
            "doc_registration": "Registration document",
            "doc_warranty_proof": "Warranty proof",
            "doc_warranty_terms": "Warranty terms",
            "doc_service": "Service / maintenance document",
            "doc_other": "Other",
        }

        self._ui_translations = {
            key: translations.get(
                f"component.{DOMAIN}.common.{key}",
                default,
            )
            for key, default in defaults.items()
        }
        return self._ui_translations

    async def _async_get_pause_translations(self) -> dict[str, str]:
        """Load Pause Editor translations once for this options flow."""

        if self._pause_translations is not None:
            return self._pause_translations

        translations = await async_get_translations(
            self.hass,
            self.hass.config.language,
            "common",
            {DOMAIN},
        )

        self._pause_translations = {
            "save": translations.get(
                f"component.{DOMAIN}.common.pause_action_save",
                "Save",
            ),
            "clear": translations.get(
                f"component.{DOMAIN}.common.pause_action_clear",
                "Clear",
            ),
            "back": translations.get(
                f"component.{DOMAIN}.common.pause_action_back",
                "Back to pauses",
            ),
        }

        return self._pause_translations

    def _get_journey_storage(self):
        """Return Journey storage for this config entry."""

        runtime_data = self._get_context_runtime_data()

        storage = runtime_data.get("journey_storage")

        if storage is None:
            raise HomeAssistantError(
                "Journey storage is not initialized"
            )

        return storage

    def _get_user_place_storage(self) -> FordTriplogUserPlaceStorage:
        """Return the user-place storage for this config entry."""

        if self._user_place_storage is not None:
            return self._user_place_storage

        runtime_data = self.hass.data.get(DOMAIN, {}).get(
            self._config_entry.entry_id, {}
        )
        coordinator = runtime_data.get("coordinator")
        storage = getattr(coordinator, "user_place_storage", None)
        if storage is None:
            raise HomeAssistantError("User place storage is not initialized")
        self._user_place_storage = storage
        return storage

    def _resolve_user_place_for_pause(
        self,
        current: Any,
        following: Any,
    ) -> dict[str, Any] | None:
        """Resolve one pause against cached user-defined places."""

        latitude = (
            getattr(current, "end_latitude", None)
            if getattr(current, "end_latitude", None) is not None
            else getattr(following, "start_latitude", None)
        )
        longitude = (
            getattr(current, "end_longitude", None)
            if getattr(current, "end_longitude", None) is not None
            else getattr(following, "start_longitude", None)
        )
        try:
            return self._get_user_place_storage().resolve_cached(
                latitude, longitude
            )
        except HomeAssistantError:
            return None

    @staticmethod
    def _pause_coordinates(
        current: Any,
        following: Any,
    ) -> tuple[float | None, float | None]:
        """Return the best coordinate pair for a pause."""

        latitude = (
            getattr(current, "end_latitude", None)
            if getattr(current, "end_latitude", None) is not None
            else getattr(following, "start_latitude", None)
        )
        longitude = (
            getattr(current, "end_longitude", None)
            if getattr(current, "end_longitude", None) is not None
            else getattr(following, "start_longitude", None)
        )
        try:
            if latitude is None or longitude is None:
                return None, None
            return float(latitude), float(longitude)
        except (TypeError, ValueError):
            return None, None

    @staticmethod
    def _pause_location(current: Any, following: Any) -> str:
        """Return the most useful automatic location for a pause."""

        return str(
            getattr(current, "end_location", None)
            or getattr(current, "end_address", None)
            or getattr(following, "start_location", None)
            or getattr(following, "start_address", None)
            or "—"
        )

    @staticmethod
    def _pause_time(value: Any) -> str:
        """Format one ISO timestamp for a compact selection label."""

        if not value:
            return "—"

        try:
            return datetime.fromisoformat(str(value)).strftime("%H:%M")
        except ValueError:
            return str(value)

    async def _async_get_pause_entries(self) -> list[dict[str, Any]]:
        """Return editable pauses from all archived journeys."""

        from .journey import build_pause_id

        entries: list[dict[str, Any]] = []
        journeys = await self._get_journey_storage().get_all_journeys()

        for journey in reversed(journeys):
            for current, following in zip(journey.items, journey.items[1:]):
                if not current.end_time or not following.start_time:
                    continue

                try:
                    start = datetime.fromisoformat(current.end_time)
                    end = datetime.fromisoformat(following.start_time)
                    duration_seconds = max(0, int((end - start).total_seconds()))
                except ValueError:
                    duration_seconds = 0

                if duration_seconds <= 0:
                    continue

                pause_id = build_pause_id(current.item_id, following.item_id)
                override = dict(journey.pause_overrides.get(pause_id, {}))
                auto_place = self._resolve_user_place_for_pause(
                    current, following
                )
                pause_latitude, pause_longitude = self._pause_coordinates(
                    current, following
                )
                location = (
                    override.get("location")
                    or (auto_place or {}).get("name")
                    or self._pause_location(current, following)
                )
                title = override.get("title")
                date_text = str(journey.date or "—")
                time_text = (
                    f"{self._pause_time(current.end_time)}–"
                    f"{self._pause_time(following.start_time)}"
                )
                minutes = round(duration_seconds / 60)
                label_parts = [date_text, time_text, f"{minutes} min", str(location)]
                if title:
                    label_parts.append(str(title))

                entries.append(
                    {
                        "value": f"{journey.journey_id}::{pause_id}",
                        "label": " · ".join(label_parts),
                        "journey_id": journey.journey_id,
                        "pause_id": pause_id,
                        "date": date_text,
                        "start_time": self._pause_time(current.end_time),
                        "_sort_time": (
                            dt_util.parse_datetime(str(current.end_time))
                            or datetime.min.replace(tzinfo=dt_util.UTC)
                        ),
                        "title": str(title or ""),
                        "location": str(location or "—"),
                        "category": str(
                            override.get("category")
                            or (auto_place or {}).get("category")
                            or ""
                        ),
                        "note": str(
                            override.get("note")
                            or (auto_place or {}).get("description")
                            or ""
                        ),
                        "user_place_id": (auto_place or {}).get("place_id"),
                        "latitude": pause_latitude,
                        "longitude": pause_longitude,
                        "cost_total": override.get("cost_total"),
                        "currency": str(override.get("currency") or ""),
                    }
                )

        # Show newest pauses first, independent of Journey/archive ordering.
        # Sort by parsed timestamps instead of ISO strings so timezone offsets
        # cannot reverse otherwise correctly ordered pauses.
        entries.sort(
            key=lambda entry: entry.get(
                "_sort_time",
                datetime.min.replace(tzinfo=dt_util.UTC),
            ).timestamp(),
            reverse=True,
        )
        for entry in entries:
            entry.pop("_sort_time", None)

        return entries

    async def async_step_pause_management(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show pause navigation."""

        return self.async_show_menu(
            step_id="pause_management",
            menu_options=[
                "pause_selection",
                "init",
            ],
        )

    async def async_step_pause_selection(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select one automatically detected Journey pause."""

        errors: dict[str, str] = {}

        try:
            pauses = await self._async_get_pause_entries()
        except (HomeAssistantError, OSError, ValueError):
            pauses = []
            errors["base"] = "pause_load_failed"

        if user_input is not None:
            selection = str(
                user_input.get(CONF_PAUSE_SELECTION) or ""
            )
            if selection == SELECTION_BACK:
                return await self.async_step_pause_management()

            if not errors and selection:
                try:
                    journey_id, pause_id = selection.split("::", 1)
                except ValueError:
                    errors["base"] = "pause_invalid_selection"
                else:
                    self._selected_pause_journey_id = journey_id
                    self._selected_pause_id = pause_id
                    return await self.async_step_pause_detail()

        schema: dict[Any, Any] = {}
        options = [
            selector.SelectOptionDict(
                value=SELECTION_BACK,
                label=await self._selection_back_label(),
            ),
            *[
                selector.SelectOptionDict(
                    value=pause["value"],
                    label=pause["label"],
                )
                for pause in pauses
            ],
        ]
        if options:
            schema[
                vol.Required(
                    CONF_PAUSE_SELECTION,
                    default=options[0]["value"],
                )
            ] = selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=options,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )

        return self.async_show_form(
            step_id="pause_selection",
            data_schema=vol.Schema(schema),
            errors=errors,
            description_placeholders={"pause_count": str(len(pauses))},
        )

    async def _async_get_selected_pause_entry(self) -> dict[str, Any] | None:
        """Return the currently selected pause entry."""

        if not self._selected_pause_journey_id or not self._selected_pause_id:
            return None

        entries = await self._async_get_pause_entries()
        return next(
            (
                entry
                for entry in entries
                if str(entry.get("journey_id") or "")
                == self._selected_pause_journey_id
                and str(entry.get("pause_id") or "")
                == self._selected_pause_id
            ),
            None,
        )

    async def async_step_pause_detail(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the selected pause as a compact navigation hub."""

        pause = await self._async_get_selected_pause_entry()
        if pause is None:
            self._selected_pause_journey_id = None
            self._selected_pause_id = None
            return await self.async_step_pause_selection()

        receipts = [
            receipt
            for receipt in await self._get_receipt_storage().async_list()
            if str(receipt.get("target_type") or "") == RECEIPT_TARGET_PAUSE
            and str(receipt.get("target_id") or "") == self._selected_pause_id
        ]

        menu_options = [
            "pause_edit",
            "pause_receipts",
        ]
        if pause.get("latitude") is not None and pause.get("longitude") is not None:
            menu_options.append("pause_save_place")
        menu_options.append("pause_selection")

        return self.async_show_menu(
            step_id="pause_detail",
            menu_options=menu_options,
            description_placeholders={
                "date": str(pause.get("date") or "—"),
                "start_time": str(pause.get("start_time") or "—"),
                "location": str(pause.get("location") or "—"),
                "title": str(pause.get("title") or "—"),
                "receipt_count": str(len(receipts)),
            },
        )

    async def async_step_pause_save_place(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Save the selected pause location as a user-defined place."""

        pause = await self._async_get_selected_pause_entry()
        if pause is None:
            return await self.async_step_pause_selection()

        latitude = pause.get("latitude")
        longitude = pause.get("longitude")
        if latitude is None or longitude is None:
            return self.async_show_form(
                step_id="pause_save_place",
                data_schema=vol.Schema({}),
                errors={"base": "pause_place_no_coordinates"},
                description_placeholders={
                    "location": str(pause.get("location") or "—"),
                    "latitude": "—",
                    "longitude": "—",
                },
            )

        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                await self._get_user_place_storage().async_add(
                    {
                        "name": user_input.get(CONF_USER_PLACE_NAME),
                        "category": user_input.get(CONF_USER_PLACE_CATEGORY, ""),
                        "description": user_input.get(
                            CONF_USER_PLACE_DESCRIPTION, ""
                        ),
                        "latitude": latitude,
                        "longitude": longitude,
                        "radius_m": user_input.get(
                            CONF_USER_PLACE_RADIUS, DEFAULT_USER_PLACE_RADIUS_M
                        ),
                        "icon": user_input.get(CONF_USER_PLACE_ICON, ""),
                    }
                )
            except UserPlaceDuplicateError:
                errors["base"] = "user_place_duplicate"
            except (HomeAssistantError, OSError, ValueError):
                errors["base"] = "user_place_save_failed"
            else:
                # Re-open the pause so the freshly cached place is applied
                # immediately to its automatic location/category/description.
                return await self.async_step_pause_detail()

        suggested_name = str(pause.get("location") or "").strip()
        if suggested_name == "—":
            suggested_name = ""

        ui_text = await self._async_get_ui_translations()
        schema = vol.Schema(
            {
                vol.Required(
                    CONF_USER_PLACE_NAME,
                    default=suggested_name,
                ): selector.TextSelector(),
                vol.Optional(
                    CONF_USER_PLACE_CATEGORY,
                    default=str(pause.get("category") or ""),
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=[ui_text[key] for key in USER_PLACE_CATEGORIES],
                        custom_value=True,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Optional(
                    CONF_USER_PLACE_DESCRIPTION,
                    default=str(pause.get("note") or ""),
                ): selector.TextSelector(
                    selector.TextSelectorConfig(multiline=True)
                ),
                vol.Required(
                    CONF_USER_PLACE_RADIUS,
                    default=DEFAULT_USER_PLACE_RADIUS_M,
                ): vol.All(vol.Coerce(int), vol.Range(min=10, max=5000)),
                vol.Optional(
                    CONF_USER_PLACE_ICON,
                    default="",
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=_user_place_icon_options(ui_text),
                        custom_value=True,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
            }
        )

        return self.async_show_form(
            step_id="pause_save_place",
            data_schema=schema,
            errors=errors,
            description_placeholders={
                "location": str(pause.get("location") or "—"),
                "latitude": f"{float(latitude):.6f}",
                "longitude": f"{float(longitude):.6f}",
            },
        )

    async def async_step_pause_receipts(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show receipt actions for the selected pause."""

        pause = await self._async_get_selected_pause_entry()
        if pause is None:
            return await self.async_step_pause_selection()

        receipts = [
            receipt
            for receipt in await self._get_receipt_storage().async_list()
            if str(receipt.get("target_type") or "") == RECEIPT_TARGET_PAUSE
            and str(receipt.get("target_id") or "") == self._selected_pause_id
        ]
        ui_text = await self._async_get_ui_translations()

        if receipts:
            lines = []
            for receipt in receipts[:10]:
                created_value = (
                    receipt.get("created_at")
                    or receipt.get("created")
                    or receipt.get("uploaded_at")
                )
                created = None
                if created_value:
                    try:
                        created = datetime.fromisoformat(
                            str(created_value).replace("Z", "+00:00")
                        )
                    except (TypeError, ValueError):
                        created = None

                if created is not None:
                    if created.tzinfo is None:
                        created = created.replace(
                            tzinfo=dt_util.DEFAULT_TIME_ZONE
                        )
                    local_created = dt_util.as_local(created)
                    receipt_date = local_created.strftime("%d.%m.%Y %H:%M")
                else:
                    receipt_date = str(pause.get("date") or "—")

                note = str(receipt.get("note") or "").strip()
                label = note or ui_text["receipt"]
                lines.append(f"{receipt_date} · {label}")

            receipt_summary = "\n".join(lines)
            if len(receipts) > 10:
                receipt_summary += (
                    f"\n… +{len(receipts) - 10} {ui_text['receipt_more']}"
                )
        else:
            receipt_summary = ui_text["receipt_none"]

        return self.async_show_menu(
            step_id="pause_receipts",
            menu_options=[
                "pause_receipt_upload",
                "pause_receipt_list",
                "pause_detail",
            ],
            description_placeholders={
                "receipt_count": str(len(receipts)),
                "receipt_summary": receipt_summary,
                "ocr_status": (
                    ui_text["ocr_enabled"]
                    if bool(self._options.get(CONF_OCR_ENABLED, False))
                    else ui_text["ocr_disabled"]
                ),
            },
        )

    async def async_step_pause_receipt_upload(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Attach a receipt directly to the currently selected pause."""

        pause = await self._async_get_selected_pause_entry()
        if pause is None:
            return await self.async_step_pause_selection()

        errors: dict[str, str] = {}

        if user_input is not None:
            uploaded_file_id = user_input[CONF_RECEIPT_FILE]
            pause_id = self._selected_pause_id
            try:
                with process_uploaded_file(
                    self.hass,
                    uploaded_file_id,
                ) as uploaded_path:
                    receipt = await self._get_receipt_storage().async_import(
                        uploaded_path,
                        target_type=RECEIPT_TARGET_PAUSE,
                        target_id=pause_id,
                        original_name=uploaded_path.name,
                        note=str(user_input.get(CONF_RECEIPT_NOTE) or ""),
                    )
            except (HomeAssistantError, OSError, ValueError):
                _LOGGER.exception(
                    "Unable to attach receipt to pause: journey_id=%s pause_id=%s",
                    self._selected_pause_journey_id,
                    pause_id,
                )
                errors["base"] = "receipt_import_failed"
            else:
                receipt_id = str(receipt.get("receipt_id") or "")
                self._selected_receipt_id = receipt_id or None

                return await self.async_step_pause_receipts()

        ui_text = await self._async_get_ui_translations()
        return self.async_show_form(
            step_id="pause_receipt_upload",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_RECEIPT_FILE,
                    ): selector.FileSelector(
                        selector.FileSelectorConfig(
                            accept=".pdf,.png,.jpg,.jpeg,.webp"
                        )
                    ),
                    vol.Optional(
                        CONF_RECEIPT_NOTE,
                        default="",
                    ): selector.TextSelector(
                        selector.TextSelectorConfig(multiline=True)
                    ),
                }
            ),
            errors=errors,
            description_placeholders={
                "date": str(pause.get("date") or "—"),
                "location": str(pause.get("location") or "—"),
                "pause_id": str(self._selected_pause_id or ""),
            },
        )

    async def async_step_pause_receipt_list(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select one receipt attached to the currently selected pause."""

        if not self._selected_pause_id:
            return await self.async_step_pause_selection()

        errors: dict[str, str] = {}
        try:
            contexts = await self._async_receipt_contexts()
            receipts = [
                receipt
                for receipt in contexts
                if str(receipt.get("target_type") or "") == RECEIPT_TARGET_PAUSE
                and str(receipt.get("target_id") or "") == self._selected_pause_id
            ]
        except (HomeAssistantError, OSError, ValueError):
            receipts = []
            errors["base"] = "receipt_load_failed"

        options = [
            selector.SelectOptionDict(
                value=SELECTION_BACK,
                label=await self._selection_back_label(),
            ),
            *[
                selector.SelectOptionDict(
                    value=str(receipt.get("receipt_id")),
                    label=str(receipt.get("display_label")),
                )
                for receipt in receipts
                if receipt.get("receipt_id")
            ],
        ]

        if user_input is not None:
            selected = str(
                user_input.get(CONF_RECEIPT_SELECTION) or ""
            )
            if selected == SELECTION_BACK:
                return await self.async_step_pause_receipts()
            if selected and not errors:
                self._selected_receipt_id = selected
                self._receipt_target_type = RECEIPT_TARGET_PAUSE
                return await self.async_step_receipt_detail()

        return self.async_show_form(
            step_id="pause_receipt_list",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_RECEIPT_SELECTION,
                        default=options[0]["value"],
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=options,
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
            errors=errors,
            description_placeholders={
                "receipt_count": str(len(receipts)),
            },
        )

    async def async_step_pause_edit(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Edit one Journey pause."""

        if not self._selected_pause_journey_id or not self._selected_pause_id:
            return await self.async_step_pause_selection()

        errors: dict[str, str] = {}
        journey = await self._get_journey_storage().load_journey_by_id(
            self._selected_pause_journey_id
        )
        if journey is None:
            errors["base"] = "pause_journey_not_found"
            return self.async_show_form(
                step_id="pause_edit",
                data_schema=vol.Schema({}),
                errors=errors,
            )

        override = dict(
            journey.pause_overrides.get(self._selected_pause_id, {})
        )
        pause_text = await self._async_get_pause_translations()

        if user_input is not None:
            action = user_input.get(CONF_PAUSE_ACTION, PAUSE_ACTION_SAVE)

            if action == PAUSE_ACTION_BACK:
                self._selected_pause_journey_id = None
                self._selected_pause_id = None
                return await self.async_step_pause_selection()

            service = (
                "clear_pause_edit"
                if action == PAUSE_ACTION_CLEAR
                else "edit_pause"
            )
            service_data: dict[str, Any] = {
                "entry_id": self._get_context_entry_id(),
                "journey_id": self._selected_pause_journey_id,
                "pause_id": self._selected_pause_id,
            }

            if action == PAUSE_ACTION_SAVE:
                service_data.update(
                    {
                        "category": user_input.get(CONF_PAUSE_CATEGORY, ""),
                        "title": user_input.get(CONF_PAUSE_TITLE, ""),
                        "note": user_input.get(CONF_PAUSE_NOTE, ""),
                        "location": user_input.get(CONF_PAUSE_LOCATION, ""),
                        "cost_total": user_input.get(CONF_PAUSE_COST_TOTAL),
                        "currency": user_input.get(CONF_PAUSE_CURRENCY, "CHF"),
                    }
                )

            try:
                await self.hass.services.async_call(
                    DOMAIN,
                    service,
                    service_data,
                    blocking=True,
                    return_response=True,
                )
            except (HomeAssistantError, ValueError):
                errors["base"] = "pause_save_failed"
            else:
                return await self.async_step_pause_detail()

        fields: dict[Any, Any] = {
            vol.Optional(
                CONF_PAUSE_CATEGORY,
                default=str(override.get("category") or "other"),
            ): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=[
                        "food",
                        "shopping",
                        "leisure",
                        "work",
                        "parking",
                        "overnight",
                        "other",
                    ],
                    custom_value=True,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            ),
            vol.Optional(
                CONF_PAUSE_TITLE,
                default=str(override.get("title") or ""),
            ): selector.TextSelector(),
            vol.Optional(
                CONF_PAUSE_NOTE,
                default=str(override.get("note") or ""),
            ): selector.TextSelector(
                selector.TextSelectorConfig(multiline=True)
            ),
            vol.Optional(
                CONF_PAUSE_LOCATION,
                default=str(override.get("location") or ""),
            ): selector.TextSelector(),
            vol.Optional(
                CONF_PAUSE_COST_TOTAL,
                default=override.get("cost_total", 0),
            ): selector.NumberSelector(
                selector.NumberSelectorConfig(
                    min=0,
                    step=0.01,
                    mode=selector.NumberSelectorMode.BOX,
                )
            ),
            vol.Optional(
                CONF_PAUSE_CURRENCY,
                default=str(override.get("currency") or "CHF"),
            ): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=["CHF", "EUR", "GBP", "USD"],
                    custom_value=True,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            ),
            vol.Required(
                CONF_PAUSE_ACTION,
                default=PAUSE_ACTION_SAVE,
            ): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=[
                        selector.SelectOptionDict(
                            value=PAUSE_ACTION_SAVE,
                            label=pause_text["save"],
                        ),
                        selector.SelectOptionDict(
                            value=PAUSE_ACTION_CLEAR,
                            label=pause_text["clear"],
                        ),
                        selector.SelectOptionDict(
                            value=PAUSE_ACTION_BACK,
                            label=pause_text["back"],
                        ),
                    ],
                    mode=selector.SelectSelectorMode.LIST,
                )
            ),
        }

        return self.async_show_form(
            step_id="pause_edit",
            data_schema=vol.Schema(fields),
            errors=errors,
            description_placeholders={
                "journey_id": self._selected_pause_journey_id,
                "pause_id": self._selected_pause_id,
                "current_title": str(override.get("title") or "—"),
            },
        )

    async def async_step_pause_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the result of a pause edit."""

        if user_input is not None:
            return await self.async_step_pause_management()

        return self.async_show_form(
            step_id="pause_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._pause_result,
        )

    async def _selection_back_label(self) -> str:
        """Return the translated label for selection-form back entries."""

        return (await self._async_get_ui_translations())["selection_back"]

    def _get_receipt_storage(self) -> FordTriplogReceiptStorage:
        """Return initialized receipt storage for this config entry."""

        runtime_data = self._get_context_runtime_data()
        storage = runtime_data.get("receipt_storage")
        if storage is None:
            raise HomeAssistantError("Receipt storage is not initialized")
        return storage

    async def async_step_receipt_management(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show receipt management actions."""

        menu_options: list[str] = []
        if bool(self._options.get(CONF_OCR_ENABLED, False)):
            menu_options.append("receipt_ocr")
        menu_options.extend(
            [
                "receipt_import_type",
                "receipt_list",
                "receipt_delete",
            ]
        )

        return self.async_show_menu(
            step_id="receipt_management",
            menu_options=menu_options,
        )

    async def async_step_ocr_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure and test the optional external OCR service."""

        errors: dict[str, str] = {}

        if user_input is not None:
            enabled = bool(user_input.get(CONF_OCR_ENABLED, False))
            url = str(user_input.get(CONF_OCR_URL) or "").strip().rstrip("/")
            api_key = str(user_input.get(CONF_OCR_API_KEY) or "").strip()
            timeout_seconds = int(user_input.get(CONF_OCR_TIMEOUT, 15))

            if enabled:
                try:
                    client = FordTriplogOCRClient(
                        async_get_clientsession(self.hass),
                        url,
                        api_key,
                        timeout_seconds,
                    )
                    health = await client.async_health()
                except ValueError:
                    errors["base"] = "ocr_invalid_url"
                except FordTriplogOCRAuthenticationError:
                    errors["base"] = "ocr_authentication_failed"
                except FordTriplogOCRConnectionError:
                    errors["base"] = "ocr_connection_failed"
                except FordTriplogOCRResponseError:
                    errors["base"] = "ocr_invalid_response"
                else:
                    updated_options = dict(self._config_entry.options)
                    updated_options.update(
                        {
                            CONF_OCR_ENABLED: True,
                            CONF_OCR_URL: client.base_url,
                            CONF_OCR_API_KEY: api_key,
                            CONF_OCR_TIMEOUT: timeout_seconds,
                        }
                    )
                    self.hass.config_entries.async_update_entry(
                        self._config_entry,
                        options=updated_options,
                    )
                    self._options.update(updated_options)
                    self._ocr_connection_result = {
                        "service": health.service,
                        "version": health.version,
                        "engine": health.engine,
                        "url": client.base_url,
                        "max_file_mb": (
                            str(health.max_file_mb)
                            if health.max_file_mb is not None
                            else "—"
                        ),
                        "pdf_mode": (
                            (await self._async_get_ui_translations())[
                                "ocr_pdf_first_page"
                            ]
                            if health.pdf_first_page_only
                            else (await self._async_get_ui_translations())[
                                "ocr_pdf_all_pages"
                            ]
                        ),
                    }
                    return await self.async_step_ocr_connection_result()
            else:
                updated_options = dict(self._config_entry.options)
                updated_options.update(
                    {
                        CONF_OCR_ENABLED: False,
                        CONF_OCR_URL: url,
                        CONF_OCR_API_KEY: api_key,
                        CONF_OCR_TIMEOUT: timeout_seconds,
                    }
                )
                self.hass.config_entries.async_update_entry(
                    self._config_entry,
                    options=updated_options,
                )
                self._options.update(updated_options)
                self._ocr_connection_result = {
                    "service": (await self._async_get_ui_translations())[
                        "ocr_service_disabled"
                    ],
                    "version": "—",
                    "engine": "—",
                    "url": url or "—",
                    "max_file_mb": "—",
                    "pdf_mode": "—",
                }
                return await self.async_step_ocr_connection_result()

        current_enabled = bool(
            self._options.get(CONF_OCR_ENABLED, False)
        )
        current_url = str(
            self._options.get(CONF_OCR_URL, "http://")
        )
        current_api_key = str(
            self._options.get(CONF_OCR_API_KEY, "")
        )
        current_timeout = int(
            self._options.get(CONF_OCR_TIMEOUT, 15)
        )

        return self.async_show_form(
            step_id="ocr_settings",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_OCR_ENABLED,
                        default=current_enabled,
                    ): selector.BooleanSelector(),
                    vol.Required(
                        CONF_OCR_URL,
                        default=current_url,
                    ): selector.TextSelector(
                        selector.TextSelectorConfig(
                            type=selector.TextSelectorType.URL,
                        )
                    ),
                    vol.Optional(
                        CONF_OCR_API_KEY,
                        default=current_api_key,
                    ): selector.TextSelector(
                        selector.TextSelectorConfig(
                            type=selector.TextSelectorType.PASSWORD,
                        )
                    ),
                    vol.Required(
                        CONF_OCR_TIMEOUT,
                        default=current_timeout,
                    ): selector.NumberSelector(
                        selector.NumberSelectorConfig(
                            min=3,
                            max=120,
                            step=1,
                            unit_of_measurement="s",
                            mode=selector.NumberSelectorMode.BOX,
                        )
                    ),
                }
            ),
            errors=errors,
        )

    async def async_step_ocr_connection_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the external OCR connection result."""

        if user_input is not None:
            return await self.async_step_settings()

        return self.async_show_form(
            step_id="ocr_connection_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._ocr_connection_result,
        )

    async def async_step_receipt_import_type(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Start attaching a receipt to a Journey pause."""

        self._receipt_target_type = RECEIPT_TARGET_PAUSE
        return await self.async_step_receipt_import()

    async def _async_get_receipt_target_options(
        self,
    ) -> list[selector.SelectOptionDict]:
        """Return selectable receipt targets."""

        if self._receipt_target_type == RECEIPT_TARGET_PAUSE:
            entries = await self._async_get_pause_entries()
            return [
                selector.SelectOptionDict(
                    value=str(entry["pause_id"]),
                    label=str(entry["label"]),
                )
                for entry in entries
            ]

        return []

    async def async_step_receipt_import(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Upload and attach one receipt."""

        self._receipt_target_type = RECEIPT_TARGET_PAUSE

        errors: dict[str, str] = {}
        try:
            targets = await self._async_get_receipt_target_options()
        except (HomeAssistantError, OSError, ValueError):
            targets = []
            errors["base"] = "receipt_target_load_failed"

        if not targets and not errors:
            errors["base"] = "receipt_no_targets"

        if user_input is not None and not errors:
            uploaded_file_id = user_input[CONF_RECEIPT_FILE]
            target_id = str(user_input[CONF_RECEIPT_TARGET])
            try:
                with process_uploaded_file(
                    self.hass,
                    uploaded_file_id,
                ) as uploaded_path:
                    receipt = await self._get_receipt_storage().async_import(
                        uploaded_path,
                        target_type=self._receipt_target_type,
                        target_id=target_id,
                        original_name=uploaded_path.name,
                        note=str(user_input.get(CONF_RECEIPT_NOTE) or ""),
                    )
            except (HomeAssistantError, OSError, ValueError):
                errors["base"] = "receipt_import_failed"
            else:
                self._receipt_result = {
                    "filename": str(receipt.get("original_filename") or receipt.get("filename") or ""),
                    "target_id": target_id,
                }
                return await self.async_step_receipt_result()

        schema: dict[Any, Any] = {}
        if targets:
            schema[
                vol.Required(
                    CONF_RECEIPT_TARGET,
                    default=targets[0]["value"],
                )
            ] = selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=targets,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )
            schema[
                vol.Required(CONF_RECEIPT_FILE)
            ] = selector.FileSelector(
                selector.FileSelectorConfig(
                    accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                )
            )
            schema[
                vol.Optional(CONF_RECEIPT_NOTE, default="")
            ] = selector.TextSelector(
                selector.TextSelectorConfig(multiline=True)
            )

        return self.async_show_form(
            step_id="receipt_import",
            data_schema=vol.Schema(schema),
            errors=errors,
        )

    async def _async_receipt_contexts(self) -> list[dict[str, Any]]:
        """Return receipts enriched with their pause context."""

        receipts = await self._get_receipt_storage().async_list()
        pauses = {
            str(entry["pause_id"]): entry
            for entry in await self._async_get_pause_entries()
        }

        enriched: list[dict[str, Any]] = []
        for receipt in receipts:
            item = dict(receipt)
            target_type = str(item.get("target_type") or "")
            target_id = str(item.get("target_id") or "")

            if target_type != RECEIPT_TARGET_PAUSE:
                continue

            pause = pauses.get(target_id, {})
            date_text = str(pause.get("date") or "—")
            time_text = str(pause.get("start_time") or "—")
            title = str(pause.get("title") or "Pause")
            location = str(pause.get("location") or "—")
            amount = pause.get("cost_total")
            currency = str(pause.get("currency") or "")
            label = f"⏸️ {date_text} {time_text} · {title} · {location}"
            kind = "Pause"

            try:
                cost = f"{float(amount):.2f} {currency}".strip() if amount is not None else "—"
            except (TypeError, ValueError):
                cost = "—"

            item.update({
                "display_label": label,
                "display_type": kind,
                "display_date": date_text,
                "display_time": time_text,
                "display_title": title,
                "display_location": location,
                "display_cost": cost,
            })
            enriched.append(item)

        enriched.sort(
            key=lambda value: str(value.get("created_at") or ""),
            reverse=True,
        )
        return enriched

    async def async_step_receipt_list(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select a receipt using its associated trip context."""

        errors: dict[str, str] = {}
        try:
            receipts = await self._async_receipt_contexts()
        except (HomeAssistantError, OSError, ValueError):
            receipts = []
            errors["base"] = "receipt_load_failed"

        options = [
            selector.SelectOptionDict(
                value=str(receipt.get("receipt_id")),
                label=str(receipt.get("display_label")),
            )
            for receipt in receipts
            if receipt.get("receipt_id")
        ]
        if not options and not errors:
            errors["base"] = "receipt_none_available"

        if user_input is not None and not errors:
            self._selected_receipt_id = str(
                user_input[CONF_RECEIPT_SELECTION]
            )
            return await self.async_step_receipt_detail()

        schema: dict[Any, Any] = {}
        if options:
            schema[
                vol.Required(
                    CONF_RECEIPT_SELECTION,
                    default=options[0]["value"],
                )
            ] = selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=options,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )

        return self.async_show_form(
            step_id="receipt_list",
            data_schema=vol.Schema(schema),
            errors=errors,
            description_placeholders={"receipt_count": str(len(options))},
        )

    @staticmethod
    def _format_receipt_ocr_status(
        value: Any,
        ui_text: dict[str, str],
    ) -> str:
        """Return a translated OCR status label."""

        status = str(value or "not_started").strip().lower()
        labels = {
            "not_started": ui_text["receipt_status_not_started"],
            "queued": ui_text["receipt_status_queued"],
            "running": ui_text["receipt_status_running"],
            "completed": ui_text["receipt_status_completed"],
            "failed": ui_text["receipt_status_failed"],
        }
        return labels.get(status, status or "—")

    async def async_step_receipt_detail(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show receipt details and offer an external browser step."""

        if user_input is not None:
            action = str(
                user_input.get(
                    CONF_RECEIPT_DETAIL_ACTION,
                    RECEIPT_DETAIL_OPEN,
                )
            )
            if action == RECEIPT_DETAIL_BACK:
                self._selected_receipt_url = None
                if (
                    self._receipt_target_type == RECEIPT_TARGET_PAUSE
                    and self._selected_pause_id
                ):
                    return await self.async_step_pause_receipt_list()
                return await self.async_step_receipt_list()
            if (
                action == RECEIPT_DETAIL_DELETE
                and self._receipt_target_type == RECEIPT_TARGET_PAUSE
                and self._selected_pause_id
            ):
                return await self.async_step_pause_receipt_delete()
            return await self.async_step_receipt_open()

        receipt_id = str(self._selected_receipt_id or "")
        receipts = await self._async_receipt_contexts()
        receipt = next(
            (
                item
                for item in receipts
                if str(item.get("receipt_id")) == receipt_id
            ),
            None,
        )
        if receipt is None:
            return self.async_show_form(
                step_id="receipt_detail",
                data_schema=vol.Schema({}),
                errors={"base": "receipt_not_found"},
            )

        size_bytes = int(receipt.get("size_bytes") or 0)
        size_text = (
            f"{size_bytes / 1024 / 1024:.1f} MB"
            if size_bytes >= 1024 * 1024
            else f"{max(1, round(size_bytes / 1024))} KB"
        )
        media_type = str(receipt.get("media_type") or "").lower()
        original_filename = str(
            receipt.get("original_filename")
            or receipt.get("filename")
            or ""
        )
        suffix = Path(original_filename).suffix.lower()

        ui_text = await self._async_get_ui_translations()

        if media_type == "application/pdf" or suffix == ".pdf":
            document_type = ui_text["document_pdf"]
        elif media_type.startswith("image/") or suffix in {
            ".jpg",
            ".jpeg",
            ".png",
            ".webp",
        }:
            document_type = ui_text["document_image"]
        else:
            document_type = ui_text["document_generic"]

        receipt_path = f"/api/sunrise_ford_triplog/receipts/{receipt_id}"
        signed_path = async_sign_path(
            self.hass,
            receipt_path,
            timedelta(minutes=10),
            use_content_user=True,
        )
        try:
            base_url = get_url(
                self.hass,
                allow_internal=True,
                allow_external=True,
                allow_cloud=True,
                allow_ip=True,
                prefer_external=True,
            ).rstrip("/")
            self._selected_receipt_url = f"{base_url}{signed_path}"
        except NoURLAvailableError:
            self._selected_receipt_url = signed_path

        return self.async_show_form(
            step_id=(
                "pause_receipt_detail"
                if self._receipt_target_type == RECEIPT_TARGET_PAUSE
                else "receipt_detail"
            ),
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_RECEIPT_DETAIL_ACTION,
                        default=RECEIPT_DETAIL_OPEN,
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=[
                                selector.SelectOptionDict(
                                    value=RECEIPT_DETAIL_OPEN,
                                    label=ui_text["receipt_open_browser"],
                                ),
                                *(
                                    [
                                        selector.SelectOptionDict(
                                            value=RECEIPT_DETAIL_DELETE,
                                            label=ui_text["receipt_delete"],
                                        )
                                    ]
                                    if self._receipt_target_type
                                    == RECEIPT_TARGET_PAUSE
                                    else []
                                ),
                                selector.SelectOptionDict(
                                    value=RECEIPT_DETAIL_BACK,
                                    label=ui_text["receipt_back_list"],
                                ),
                            ],
                            mode=selector.SelectSelectorMode.LIST,
                        )
                    )
                }
            ),
            description_placeholders={
                "type": str(receipt.get("display_type") or "—"),
                "date": str(receipt.get("display_date") or "—"),
                "title": str(receipt.get("display_title") or "—"),
                "location": str(receipt.get("display_location") or "—"),
                "cost": str(receipt.get("display_cost") or "—"),
                "document_type": document_type,
                "filename": document_type,
                "size": size_text,
                "ocr_status": self._format_receipt_ocr_status(
                    receipt.get("ocr_status"),
                    ui_text,
                ),
            },
        )

    async def async_step_pause_receipt_detail(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle the pause-specific receipt detail step."""

        return await self.async_step_receipt_detail(user_input)

    async def async_step_pause_receipt_delete(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Confirm and permanently delete the selected pause receipt."""

        receipt_id = str(self._selected_receipt_id or "")
        receipts = await self._async_receipt_contexts()
        receipt = next(
            (
                item
                for item in receipts
                if str(item.get("receipt_id") or "") == receipt_id
                and str(item.get("target_type") or "") == RECEIPT_TARGET_PAUSE
                and str(item.get("target_id") or "") == self._selected_pause_id
            ),
            None,
        )
        if receipt is None:
            return self.async_show_form(
                step_id="pause_receipt_delete",
                data_schema=vol.Schema({}),
                errors={"base": "receipt_not_found"},
            )

        errors: dict[str, str] = {}
        if user_input is not None:
            if not bool(user_input.get("confirm", False)):
                return await self.async_step_pause_receipt_list()
            try:
                removed = await self._get_receipt_storage().async_remove(receipt_id)
            except (HomeAssistantError, OSError, ValueError):
                errors["base"] = "receipt_delete_failed"
            else:
                if removed is None:
                    errors["base"] = "receipt_not_found"
                else:
                    self._selected_receipt_id = None
                    self._selected_receipt_url = None
                    return await self.async_step_pause_receipts()

        return self.async_show_form(
            step_id="pause_receipt_delete",
            data_schema=vol.Schema(
                {
                    vol.Required("confirm", default=False): selector.BooleanSelector(),
                }
            ),
            errors=errors,
            description_placeholders={
                "filename": str(
                    receipt.get("original_filename")
                    or receipt.get("filename")
                    or "—"
                ),
                "date": str(receipt.get("display_date") or "—"),
                "title": str(receipt.get("display_title") or "—"),
            },
        )

    async def async_step_receipt_open(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Open the signed receipt URL using a Home Assistant external step."""

        if not self._selected_receipt_url:
            if (
                self._receipt_target_type == RECEIPT_TARGET_PAUSE
                and self._selected_pause_id
            ):
                return await self.async_step_pause_receipt_list()
            return await self.async_step_receipt_list()

        return self.async_external_step(
            step_id="receipt_open",
            url=self._selected_receipt_url,
        )

    @staticmethod
    def _format_receipt_processing_status(
        receipt: dict[str, Any],
        ui_text: dict[str, str],
    ) -> str:
        """Return one compact translated OCR status label."""

        ocr_status = str(
            receipt.get("ocr_status") or "not_started"
        ).lower()

        if ocr_status == "failed":
            return f"⚠ {ui_text['receipt_status_failed']}"
        if ocr_status == "running":
            return f"⏳ {ui_text['receipt_status_running']}"
        if ocr_status != "completed":
            return f"⬜ {ui_text['receipt_status_unread']}"
        return f"✅ {ui_text['receipt_status_ocr_completed']}"


    def _get_ocr_client(self) -> FordTriplogOCRClient:
        """Return a configured client for the external OCR service."""

        if not bool(self._options.get(CONF_OCR_ENABLED, False)):
            raise HomeAssistantError("OCR is not enabled")

        return FordTriplogOCRClient(
            async_get_clientsession(self.hass),
            str(self._options.get(CONF_OCR_URL) or ""),
            str(self._options.get(CONF_OCR_API_KEY) or ""),
            int(self._options.get(CONF_OCR_TIMEOUT, 15)),
        )

    async def async_step_receipt_ocr(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select a stored receipt and run external OCR."""

        errors: dict[str, str] = {}

        if not bool(self._options.get(CONF_OCR_ENABLED, False)):
            return self.async_show_form(
                step_id="receipt_ocr",
                data_schema=vol.Schema({}),
                errors={"base": "ocr_not_configured"},
            )

        try:
            receipts = await self._async_receipt_contexts()
        except (HomeAssistantError, OSError, RuntimeError, ValueError):
            receipts = []
            errors["base"] = "receipt_load_failed"

        options = [
            selector.SelectOptionDict(
                value=str(receipt.get("receipt_id")),
                label=(
                    f"{self._format_receipt_processing_status(receipt, await self._async_get_ui_translations())} · "
                    f"{receipt.get('display_label') or receipt.get('receipt_id')}"
                ),
            )
            for receipt in receipts
            if receipt.get("receipt_id")
        ]

        if not options and not errors:
            errors["base"] = "receipt_none_available"

        if user_input is not None and not errors:
            receipt_id = str(user_input[CONF_RECEIPT_OCR_SELECTION])

            try:
                receipt = await self._get_receipt_storage().async_analyze(
                    receipt_id,
                    self._get_ocr_client(),
                )
            except FordTriplogOCRAuthenticationError:
                _LOGGER.exception(
                    "Receipt OCR authentication failed: receipt_id=%s",
                    receipt_id,
                )
                errors["base"] = "ocr_authentication_failed"
            except FordTriplogOCRConnectionError:
                _LOGGER.exception(
                    "Receipt OCR connection failed: receipt_id=%s",
                    receipt_id,
                )
                errors["base"] = "ocr_connection_failed"
            except FordTriplogOCRResponseError:
                _LOGGER.exception(
                    "Receipt OCR service response failed: receipt_id=%s",
                    receipt_id,
                )
                errors["base"] = "receipt_ocr_response_failed"
            except (HomeAssistantError, OSError, RuntimeError, ValueError):
                _LOGGER.exception(
                    "Receipt OCR processing failed: receipt_id=%s",
                    receipt_id,
                )
                errors["base"] = "receipt_ocr_failed"
            except Exception:
                _LOGGER.exception(
                    "Unexpected receipt OCR error: receipt_id=%s",
                    receipt_id,
                )
                errors["base"] = "receipt_ocr_failed"
            else:
                ocr_result = receipt.get("ocr_result", {})
                if not isinstance(ocr_result, dict):
                    ocr_result = {}

                raw_text = str(ocr_result.get("raw_text") or "").strip()
                display_text = raw_text
                if len(display_text) > 5000:
                    display_text = display_text[:5000] + "\n…"

                confidence = ocr_result.get("confidence")
                confidence_text = "—"
                if isinstance(confidence, (int, float)):
                    confidence_text = f"{float(confidence) * 100:.1f} %"

                elapsed = ocr_result.get("elapsed_seconds")
                elapsed_text = "—"
                if isinstance(elapsed, (int, float)):
                    elapsed_text = f"{float(elapsed):.3f} s"

                source_page = ocr_result.get("source_page")
                page_text = (
                    str(source_page)
                    if source_page is not None
                    else "—"
                )

                document_name = str(
                    receipt.get("original_filename")
                    or receipt.get("filename")
                    or (await self._async_get_ui_translations())["receipt"]
                )

                self._receipt_ocr_result = {
                    # Current dev21 placeholders.
                    "document": document_name,
                    "engine": str(
                        ocr_result.get("engine") or "—"
                    ),
                    "service_version": str(
                        ocr_result.get("service_version") or "—"
                    ),
                    "elapsed": elapsed_text,
                    "confidence": confidence_text,
                    "page": page_text,
                    "character_count": str(len(raw_text)),
                    "raw_text": display_text or (await self._async_get_ui_translations())["receipt_text_none"],
                    "filename": document_name,
                }
                return await self.async_step_receipt_ocr_result()

        schema: dict[Any, Any] = {}
        if options:
            schema[
                vol.Required(
                    CONF_RECEIPT_OCR_SELECTION,
                    default=options[0]["value"],
                )
            ] = selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=options,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )

        return self.async_show_form(
            step_id="receipt_ocr",
            data_schema=vol.Schema(schema),
            errors=errors,
        )

    async def async_step_receipt_ocr_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the stored external OCR result."""

        if user_input is not None:
            return await self.async_step_receipt_management()

        return self.async_show_form(
            step_id="receipt_ocr_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._receipt_ocr_result,
        )

    async def async_step_receipt_delete(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select and permanently remove one receipt."""

        errors: dict[str, str] = {}
        try:
            receipts = await self._async_receipt_contexts()
        except (HomeAssistantError, OSError, ValueError):
            receipts = []
            errors["base"] = "receipt_load_failed"

        options = [
            selector.SelectOptionDict(
                value=str(receipt.get("receipt_id")),
                label=str(receipt.get("display_label") or receipt.get("receipt_id")),
            )
            for receipt in receipts
            if receipt.get("receipt_id")
        ]
        if not options and not errors:
            errors["base"] = "receipt_none_available"

        if user_input is not None and not errors:
            receipt_id = str(user_input[CONF_RECEIPT_SELECTION])
            try:
                removed = await self._get_receipt_storage().async_remove(receipt_id)
            except (HomeAssistantError, OSError, ValueError):
                errors["base"] = "receipt_delete_failed"
            else:
                if removed is None:
                    errors["base"] = "receipt_not_found"
                else:
                    self._receipt_result = {
                        "filename": str(removed.get("original_filename") or removed.get("filename") or ""),
                        "target_id": "",
                    }
                    return await self.async_step_receipt_result()

        schema: dict[Any, Any] = {}
        if options:
            schema[
                vol.Required(
                    CONF_RECEIPT_SELECTION,
                    default=options[0]["value"],
                )
            ] = selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=options,
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )

        return self.async_show_form(
            step_id="receipt_delete",
            data_schema=vol.Schema(schema),
            errors=errors,
        )

    async def async_step_receipt_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show receipt operation result."""

        if user_input is not None:
            return await self.async_step_receipt_management()
        self._receipt_result.setdefault(
            "status",
            (await self._async_get_ui_translations())["operation_completed"],
        )
        return self.async_show_form(
            step_id="receipt_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._receipt_result,
        )

    def _get_journey_rebuilder(self):
        """Return the Journey rebuilder for this config entry."""

        runtime_data = self._get_context_runtime_data()

        rebuilder = runtime_data.get("journey_rebuilder")

        if rebuilder is None:
            raise HomeAssistantError(
                "Journey rebuilder is not initialized"
            )

        return rebuilder

    def _get_route_rebuilder(self) -> FordTriplogRouteRebuilder:
        """Return an OSRM route rebuilder for the current options."""

        runtime_data = self._get_context_runtime_data()

        route_storage = runtime_data.get("route_storage")
        if route_storage is None:
            raise HomeAssistantError(
                "Route storage is not initialized"
            )

        context_config = self._get_context_config()
        return FordTriplogRouteRebuilder(
            self.hass,
            route_storage,
            osrm_url=str(
                context_config.get(
                    CONF_OSRM_URL,
                    DEFAULT_OSRM_URL,
                )
                or ""
            ),
            radius_meters=float(
                context_config.get(
                    CONF_OSRM_MATCH_RADIUS,
                    DEFAULT_OSRM_MATCH_RADIUS,
                )
            ),
        )

    @staticmethod
    def _journey_date_schema(
        *,
        include_confirmation: bool = False,
    ) -> vol.Schema:
        """Build the optional Journey date-range schema."""

        fields: dict[Any, Any] = {
            vol.Optional("start_date"): selector.DateSelector(),
            vol.Optional("end_date"): selector.DateSelector(),
        }

        if include_confirmation:
            fields[
                vol.Required(
                    "confirm",
                    default=False,
                )
            ] = selector.BooleanSelector()

        return vol.Schema(fields)

    async def async_step_journey_management(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show Journey maintenance actions."""

        return self.async_show_menu(
            step_id="journey_management",
            menu_options=[
                "journey_update",
                "journey_rebuild",
                "journey_delete",
                "init",
            ],
        )

    async def async_step_journey_update(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Create missing Journeys in an optional date range."""

        errors: dict[str, str] = {}

        if user_input is not None:
            try:
                result = await self._get_journey_rebuilder().async_update_journeys(
                    start_date=user_input.get("start_date"),
                    end_date=user_input.get("end_date"),
                )
            except (HomeAssistantError, ValueError):
                errors["base"] = "journey_operation_failed"
            else:
                self._journey_result = self._format_journey_result(
                    result.to_dict()
                )
                return await self.async_step_journey_result()

        return self.async_show_form(
            step_id="journey_update",
            data_schema=self._journey_date_schema(),
            errors=errors,
        )

    async def async_step_journey_rebuild(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Rebuild Journeys in an optional date range."""

        errors: dict[str, str] = {}

        if user_input is not None:
            if not user_input.get("confirm"):
                errors["base"] = "journey_confirmation_required"
            else:
                rebuilder = self._get_journey_rebuilder()

                if rebuilder.is_running:
                    errors["base"] = "journey_operation_busy"
                else:
                    start_date = user_input.get("start_date")
                    end_date = user_input.get("end_date")

                    async def _run_rebuild_background() -> None:
                        try:
                            result = await rebuilder.async_rebuild_journeys(
                                start_date=start_date,
                                end_date=end_date,
                            )
                        except Exception:  # noqa: BLE001
                            _LOGGER.exception(
                                "Journey rebuild from options flow failed in background"
                            )
                            return

                        _LOGGER.info(
                            "Journey rebuild from options flow completed in background: %s",
                            result.to_dict(),
                        )

                    self.hass.async_create_task(_run_rebuild_background())
                    _LOGGER.info(
                        "Journey rebuild started in background from options flow: "
                        "start_date=%s end_date=%s",
                        start_date,
                        end_date,
                    )
                    return await self.async_step_init()

        return self.async_show_form(
            step_id="journey_rebuild",
            data_schema=self._journey_date_schema(
                include_confirmation=True
            ),
            errors=errors,
        )

    async def async_step_journey_delete(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Delete Journeys in an optional date range."""

        errors: dict[str, str] = {}

        if user_input is not None:
            if not user_input.get("confirm"):
                errors["base"] = "journey_confirmation_required"
            else:
                try:
                    result = await self._get_journey_rebuilder().async_delete_journeys(
                        start_date=user_input.get("start_date"),
                        end_date=user_input.get("end_date"),
                    )
                except (HomeAssistantError, ValueError):
                    errors["base"] = "journey_operation_failed"
                else:
                    self._journey_result = self._format_journey_result(
                        result.to_dict()
                    )
                    return await self.async_step_journey_result()

        return self.async_show_form(
            step_id="journey_delete",
            data_schema=self._journey_date_schema(
                include_confirmation=True
            ),
            errors=errors,
        )

    async def async_step_journey_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show a Journey maintenance result."""

        if user_input is not None:
            return await self.async_step_journey_management()

        return self.async_show_form(
            step_id="journey_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._journey_result,
        )

    @staticmethod
    def _format_journey_result(
        result: dict[str, Any],
    ) -> dict[str, str]:
        """Format result values for translation placeholders."""

        affected_dates = result.get("affected_dates") or []

        return {
            "mode": str(result.get("mode") or ""),
            "start_date": str(result.get("start_date") or "—"),
            "end_date": str(result.get("end_date") or "—"),
            "source_trips": str(result.get("source_trips", 0)),
            "processed_records": str(result.get("processed_records", 0)),
            "journeys_created": str(result.get("journeys_created", 0)),
            "journeys_deleted": str(result.get("journeys_deleted", 0)),
            "source_files_skipped": str(
                result.get(
                    "source_files_skipped",
                    result.get("skipped_records", 0),
                )
            ),
            "affected_dates": ", ".join(affected_dates) or "—",
        }


    async def async_step_route_management(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show route/OSRM maintenance actions."""

        return self.async_show_menu(
            step_id="route_management",
            menu_options=[
                "route_rebuild_last",
                "route_rebuild_raw",
                "route_rebuild_all",
                "init",
            ],
        )

    async def _async_route_rebuild_step(
        self,
        *,
        step_id: str,
        mode: str,
        user_input: dict[str, Any] | None,
    ) -> ConfigFlowResult:
        """Run one confirmed route rebuild maintenance action."""

        errors: dict[str, str] = {}

        if user_input is not None:
            if not user_input.get("confirm"):
                errors["base"] = "route_rebuild_confirmation_required"
            else:
                try:
                    result = await self._get_route_rebuilder().async_rebuild(
                        mode  # type: ignore[arg-type]
                    )
                except ValueError as err:
                    if "OSRM is not configured" in str(err):
                        errors["base"] = "route_osrm_not_configured"
                    else:
                        errors["base"] = "route_rebuild_failed"
                except HomeAssistantError:
                    errors["base"] = "route_rebuild_failed"
                else:
                    self._route_result = {
                        key: str(value)
                        for key, value in result.to_dict().items()
                    }
                    self._route_result["last_trip_id"] = (
                        self._route_result.get("last_trip_id") or "—"
                    )
                    return await self.async_step_route_rebuild_result()

        return self.async_show_form(
            step_id=step_id,
            data_schema=vol.Schema(
                {
                    vol.Required(
                        "confirm",
                        default=False,
                    ): selector.BooleanSelector(),
                }
            ),
            errors=errors,
        )

    async def async_step_route_rebuild_last(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Re-run OSRM matching for the latest completed route."""

        return await self._async_route_rebuild_step(
            step_id="route_rebuild_last",
            mode="last",
            user_input=user_input,
        )

    async def async_step_route_rebuild_raw(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Re-run OSRM matching for raw/unmatched routes."""

        return await self._async_route_rebuild_step(
            step_id="route_rebuild_raw",
            mode="raw",
            user_input=user_input,
        )

    async def async_step_route_rebuild_all(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Re-run OSRM matching for all completed routes."""

        return await self._async_route_rebuild_step(
            step_id="route_rebuild_all",
            mode="all",
            user_input=user_input,
        )

    async def async_step_route_rebuild_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show route rebuild result."""

        if user_input is not None:
            return await self.async_step_route_management()

        return self.async_show_form(
            step_id="route_rebuild_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._route_result,
        )

    async def _format_export_period(
        self,
        start_date: Any,
        end_date: Any,
    ) -> str:
        """Return one localized export period label."""

        ui_text = await self._async_get_ui_translations()

        start = str(start_date or "").strip()
        end = str(end_date or "").strip()

        if not start and not end:
            return ui_text["export_all_data"]
        if start and not end:
            return ui_text["export_from"].format(date=start)
        if end and not start:
            return ui_text["export_until"].format(date=end)

        return ui_text["export_range"].format(
            start=start,
            end=end,
        )


    def _get_trip_storage(self):
        """Return Sunrise Ford Triplog storage for this config entry."""

        runtime_data = self._get_context_runtime_data()

        storage = runtime_data.get("storage")

        if storage is None:
            coordinator = runtime_data.get("coordinator")
            storage = getattr(coordinator, "storage", None)

        if storage is None:
            raise HomeAssistantError(
                "Sunrise Ford Triplog storage is not initialized"
            )

        return storage

    def _get_export_journey_storage(self):
        """Return Journey storage for this config entry."""

        runtime_data = self._get_context_runtime_data()

        storage = runtime_data.get("journey_storage")
        if storage is None:
            raise HomeAssistantError(
                "Journey storage is not initialized"
            )

        return storage

    async def async_step_export(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show export navigation."""

        return self.async_show_menu(
            step_id="export",
            menu_options=[
                "export_trips",
                "export_routes",
                "export_journeys",
                "export_driving_monthly",
                "init",
            ],
        )

    async def async_step_export_routes(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Choose which kind of stored route to export."""
        if user_input is not None:
            self._route_export_scope = user_input["scope"]
            return await self.async_step_export_routes_select()
        return self.async_show_form(
            step_id="export_routes",
            data_schema=vol.Schema({
                vol.Required("scope", default="day"): vol.In({
                    "trip": "Trip", "journey": "Journey", "day": "Day"
                }),
            }),
        )

    async def async_step_export_routes_select(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Select an existing route, Journey or day; never require manual IDs."""
        from .route_export import _valid_coordinates

        scope = getattr(self, "_route_export_scope", "day")
        ui_text = await self._async_get_ui_translations()
        errors: dict[str, str] = {}
        choices: dict[str, str] = {}
        route_storage = None
        journey_storage = None
        try:
            runtime = self._get_context_runtime_data()
            route_storage = runtime.get("route_storage")
            if route_storage is None:
                raise HomeAssistantError("Route storage is not initialized")
            all_routes = await route_storage.async_list_routes()
            valid_routes = [r for r in all_routes if _valid_coordinates(r, "raw")[0] or _valid_coordinates(r, "osrm")[0]]
            route_by_id = {str(r.get("trip_id")): r for r in valid_routes if r.get("trip_id") is not None}
            if scope == "trip":
                for route in reversed(valid_routes):
                    trip_id = str(route.get("trip_id") or "")
                    if not trip_id:
                        continue
                    stamp = route_storage._route_timestamp(route)
                    when = dt_util.as_local(stamp).strftime("%d.%m.%Y %H:%M") if stamp and stamp.tzinfo else str(stamp or "")
                    points = len(route.get("points") or [])
                    points_text = ui_text["route_export_gps_points"].replace("{count}", str(points))
                    choices[trip_id] = f"{when} | {points_text} | {trip_id}"
            elif scope == "day":
                days: dict[str, int] = {}
                for route in valid_routes:
                    local_date = route_storage._route_local_date(route)
                    if local_date is not None:
                        key = local_date.isoformat()
                        days[key] = days.get(key, 0) + 1
                for key in sorted(days, reverse=True):
                    routes_text = ui_text["route_export_routes"].replace("{count}", str(days[key]))
                    choices[key] = f"{key[8:10]}.{key[5:7]}.{key[:4]} | {routes_text}"
            else:
                journey_storage = self._get_export_journey_storage()
                journeys = await journey_storage.get_all_journeys()
                for item in journeys:
                    data = item.to_dict() if hasattr(item, "to_dict") else item
                    if not isinstance(data, dict):
                        continue
                    journey_id = str(data.get("journey_id") or "")
                    ids = data.get("trip_ids") or []
                    if not journey_id or not isinstance(ids, (list, tuple)):
                        continue
                    available = sum(str(tid) in route_by_id for tid in ids)
                    if available:
                        day = str(data.get("date") or data.get("start_time") or "")[:10]
                        routes_text = ui_text["route_export_routes"].replace("{count}", f"{available}/{len(ids)}")
                        choices[journey_id] = f"{day} | {routes_text} | {journey_id}"
                choices = dict(reversed(list(choices.items())))
        except (HomeAssistantError, OSError, RuntimeError, ValueError, KeyError, TypeError):
            _LOGGER.exception("Failed to list stored routes for export")
            errors["base"] = "export_failed"

        if user_input is not None and not errors:
            identifier = str(user_input["identifier"])
            if identifier not in choices:
                errors["base"] = "export_failed"
            else:
                try:
                    exporter = FordTriplogExporter(self.hass, self._get_trip_storage())
                    result = await exporter.async_export_routes(
                        route_storage,
                        scope=scope,
                        identifier=identifier,
                        format=user_input["format"],
                        geometry=user_input["geometry"],
                        journey_storage=journey_storage or self._get_export_journey_storage(),
                    )
                    filename = result["filename"]
                    signed_path = async_sign_path(self.hass, f"/api/sunrise_ford_triplog/exports/{filename}", timedelta(minutes=10), use_content_user=True)
                    try:
                        base_url = get_url(self.hass, allow_internal=True, allow_external=True, allow_cloud=True, allow_ip=True, prefer_external=True).rstrip("/")
                        self._selected_export_url = f"{base_url}{signed_path}"
                    except NoURLAvailableError:
                        self._selected_export_url = signed_path
                    self._export_kind = "routes"
                    self._export_result = {
                        "record_count": str(result["record_count"]),
                        "record_type": "Routes",
                        "filename": filename,
                        "path": str(result["path"]),
                        "period": choices[identifier],
                    }
                    return await self.async_step_export_result()
                except (HomeAssistantError, OSError, RuntimeError, ValueError, KeyError):
                    _LOGGER.exception("Route export failed")
                    errors["base"] = "export_failed"

        return self.async_show_form(
            step_id="export_routes_select",
            data_schema=vol.Schema({
                vol.Required("identifier"): vol.In(choices) if choices else vol.In({"": ui_text["route_export_none"]}),
                vol.Required("format", default="gpx"): vol.In({"gpx": "GPX", "geojson": "GeoJSON"}),
                vol.Required("geometry", default="raw"): vol.In({"raw": "Original GPS", "osrm": "OSRM (Fallback: Original GPS)"}),
            }),
            errors=errors,
        )

    async def async_step_export_trips(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Export archived Trips to CSV."""

        errors: dict[str, str] = {}

        if user_input is not None:
            start_date = user_input.get(CONF_EXPORT_START_DATE)
            end_date = user_input.get(CONF_EXPORT_END_DATE)

            if (
                start_date is not None
                and end_date is not None
                and start_date > end_date
            ):
                errors["base"] = "export_invalid_date_range"
            else:
                try:
                    exporter = FordTriplogExporter(
                        self.hass,
                        self._get_trip_storage(),
                    )
                    result = await exporter.async_export_trips(
                        start_date=start_date,
                        end_date=end_date,
                    )
                except (
                    HomeAssistantError,
                    OSError,
                    RuntimeError,
                    ValueError,
                ):
                    _LOGGER.exception("Trip CSV export failed")
                    errors["base"] = "export_failed"
                else:
                    filename = str(
                        result.get("filename") or ""
                    )
                    export_path = (
                        f"/api/sunrise_ford_triplog/exports/{filename}"
                    )
                    signed_path = async_sign_path(
                        self.hass,
                        export_path,
                        timedelta(minutes=10),
                        use_content_user=True,
                    )
                    try:
                        base_url = get_url(
                            self.hass,
                            allow_internal=True,
                            allow_external=True,
                            allow_cloud=True,
                            allow_ip=True,
                            prefer_external=True,
                        ).rstrip("/")
                        self._selected_export_url = (
                            f"{base_url}{signed_path}"
                        )
                    except NoURLAvailableError:
                        self._selected_export_url = signed_path

                    self._export_kind = "trips"
                    self._export_result = {
                        "record_count": str(
                            result.get("record_count", 0)
                        ),
                        "record_type": "Trips",
                        "filename": filename,
                        "path": str(
                            result.get("path") or ""
                        ),
                        "period": await self._format_export_period(
                            result.get("start_date"),
                            result.get("end_date"),
                        ),
                    }
                    return await self.async_step_export_result()

        return self.async_show_form(
            step_id="export_trips",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_EXPORT_START_DATE
                    ): selector.DateSelector(),
                    vol.Optional(
                        CONF_EXPORT_END_DATE
                    ): selector.DateSelector(),
                }
            ),
            errors=errors,
        )

    async def async_step_export_journeys(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Export archived Journeys to CSV."""

        errors: dict[str, str] = {}

        if user_input is not None:
            start_date = user_input.get(CONF_EXPORT_START_DATE)
            end_date = user_input.get(CONF_EXPORT_END_DATE)

            if (
                start_date is not None
                and end_date is not None
                and start_date > end_date
            ):
                errors["base"] = "export_invalid_date_range"
            else:
                try:
                    exporter = FordTriplogExporter(
                        self.hass,
                        self._get_trip_storage(),
                    )
                    result = await exporter.async_export_journeys(
                        self._get_export_journey_storage(),
                        start_date=start_date,
                        end_date=end_date,
                    )
                except (
                    HomeAssistantError,
                    OSError,
                    RuntimeError,
                    ValueError,
                ):
                    _LOGGER.exception("Journey CSV export failed")
                    errors["base"] = "export_failed"
                else:
                    filename = str(
                        result.get("filename") or ""
                    )
                    export_path = (
                        f"/api/sunrise_ford_triplog/exports/{filename}"
                    )
                    signed_path = async_sign_path(
                        self.hass,
                        export_path,
                        timedelta(minutes=10),
                        use_content_user=True,
                    )
                    try:
                        base_url = get_url(
                            self.hass,
                            allow_internal=True,
                            allow_external=True,
                            allow_cloud=True,
                            allow_ip=True,
                            prefer_external=True,
                        ).rstrip("/")
                        self._selected_export_url = (
                            f"{base_url}{signed_path}"
                        )
                    except NoURLAvailableError:
                        self._selected_export_url = signed_path

                    self._export_kind = "journeys"
                    self._export_result = {
                        "record_count": str(
                            result.get("record_count", 0)
                        ),
                        "filename": filename,
                        "path": str(
                            result.get("path") or ""
                        ),
                        "period": await self._format_export_period(
                            result.get("start_date"),
                            result.get("end_date"),
                        ),
                        "record_type": "Journeys",
                    }
                    return await self.async_step_export_result()

        return self.async_show_form(
            step_id="export_journeys",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_EXPORT_START_DATE
                    ): selector.DateSelector(),
                    vol.Optional(
                        CONF_EXPORT_END_DATE
                    ): selector.DateSelector(),
                }
            ),
            errors=errors,
        )

    async def async_step_export_driving_monthly(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Export complete driving history aggregated by calendar month."""

        try:
            exporter = FordTriplogExporter(
                self.hass,
                self._get_trip_storage(),
            )
            result = await exporter.async_export_monthly_driving_statistics(
                self._get_export_journey_storage(),
            )
        except (
            HomeAssistantError,
            OSError,
            RuntimeError,
            ValueError,
        ):
            _LOGGER.exception("Monthly driving statistics CSV export failed")
            return self.async_abort(reason="export_failed")

        filename = str(result.get("filename") or "")
        export_path = f"/api/sunrise_ford_triplog/exports/{filename}"
        signed_path = async_sign_path(
            self.hass,
            export_path,
            timedelta(minutes=10),
            use_content_user=True,
        )
        try:
            base_url = get_url(
                self.hass,
                allow_internal=True,
                allow_external=True,
                allow_cloud=True,
                allow_ip=True,
                prefer_external=True,
            ).rstrip("/")
            self._selected_export_url = f"{base_url}{signed_path}"
        except NoURLAvailableError:
            self._selected_export_url = signed_path

        self._export_kind = "driving_monthly"
        self._export_result = {
            "record_count": str(result.get("record_count", 0)),
            "filename": filename,
            "path": str(result.get("path") or ""),
            "period": await self._format_export_period(
                result.get("start_date"),
                result.get("end_date"),
            ),
            "record_type": "Months",
        }
        return await self.async_step_export_result()


    async def async_step_export_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show CSV export result and download action."""

        return self.async_show_menu(
            step_id="export_result",
            menu_options=[
                "export_download",
                "export",
            ],
            description_placeholders=self._export_result,
        )

    async def async_step_export_download(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Open the signed CSV download URL."""

        if not self._selected_export_url:
            return await self.async_step_export()

        return self.async_external_step(
            step_id="export_download",
            url=self._selected_export_url,
        )


    async def async_step_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show settings navigation."""

        vehicle_id = self._ensure_vehicle_context_id()
        return self.async_show_menu(
            step_id="settings",
            menu_options=[
                "general_settings",
                "vehicle_settings",
                "vehicle_sensors",
                "route_tracker_settings",
                "osrm_settings",
                "ocr_settings",
                "init",
            ],
            description_placeholders={
                "vehicle_name": self._context_vehicle_name(),
                "vehicle_id": str(vehicle_id),
            },
        )

    async def async_step_vehicle_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure the selected vehicle display name and identity."""

        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()
        identity = async_detect_vehicle_identity(
            self.hass,
            context_config,
        )
        runtime_data = self._get_context_runtime_data()
        vehicle = runtime_data.get("vehicle") or {}
        vehicle_id = int(
            context_config.get(CONF_VEHICLE_ID)
            or runtime_data.get("vehicle_id")
            or vehicle.get("vehicle_id")
            or self._ensure_vehicle_context_id()
        )
        vin = str(vehicle.get("vin") or identity.vin or "—")
        source = str(identity.source or "—")
        detected_name = str(
            identity.name
            or identity.model
            or vehicle.get("name")
            or "—"
        )

        if user_input is not None:
            updated_options = dict(context_entry.options)
            updated_options[CONF_VEHICLE_NAME] = str(
                user_input.get(CONF_VEHICLE_NAME) or ""
            ).strip()

            self.hass.config_entries.async_update_entry(
                context_entry,
                options=updated_options,
            )
            return await self.async_step_settings()

        current_name = str(
            context_config.get(CONF_VEHICLE_NAME)
            or vehicle.get("name")
            or identity.name
            or identity.model
            or f"Vehicle {vehicle_id}"
        )

        return self.async_show_form(
            step_id="vehicle_settings",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_VEHICLE_NAME,
                        default=current_name,
                    ): selector.TextSelector()
                }
            ),
            description_placeholders={
                "vehicle_id": str(vehicle_id),
                "vin": vin,
                "source": source,
                "detected_name": detected_name,
            },
        )


    async def async_step_vehicle_sensors(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure vehicle source entities."""

        errors: dict[str, str] = {}
        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()
        if user_input is not None:
            if _contains_ford_triplog_input(
                self.hass,
                user_input,
                (
                    CONF_IGNITION,
                    CONF_ODOMETER,
                    CONF_TRACKER,
                ),
            ):
                errors["base"] = "ford_triplog_entity_not_allowed"
            else:
                updated_options = dict(context_entry.options)
                updated_options.update(user_input)

                self.hass.config_entries.async_update_entry(
                    context_entry,
                    options=updated_options,
                )
                return await self.async_step_settings()
        blocked_sensors = _ford_triplog_entities(self.hass, {"sensor"})
        blocked_trackers = _ford_triplog_entities(self.hass, {"device_tracker"})

        return self.async_show_form(
            step_id="vehicle_sensors",
            errors=errors,
            data_schema=self.add_suggested_values_to_schema(
                vol.Schema(
                    {
                        vol.Required(CONF_IGNITION): selector.EntitySelector(
                            selector.EntitySelectorConfig(domain="sensor", exclude_entities=blocked_sensors)
                        ),
                        vol.Required(CONF_ODOMETER): selector.EntitySelector(
                            selector.EntitySelectorConfig(domain="sensor", exclude_entities=blocked_sensors)
                        ),
                        vol.Required(CONF_TRACKER): selector.EntitySelector(
                            selector.EntitySelectorConfig(
                                domain="device_tracker",
                                exclude_entities=blocked_trackers,
                            )
                        ),
                    }
                ),
                context_config,
            ),
        )


    async def async_step_osrm_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure and test the optional local OSRM service."""

        errors: dict[str, str] = {}
        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()

        if user_input is not None:
            enabled = bool(
                user_input.get(
                    CONF_OSRM_ENABLED,
                    DEFAULT_OSRM_ENABLED,
                )
            )
            url = str(
                user_input.get(CONF_OSRM_URL) or ""
            ).strip().rstrip("/")
            radius = float(
                user_input.get(
                    CONF_OSRM_MATCH_RADIUS,
                    DEFAULT_OSRM_MATCH_RADIUS,
                )
            )
            minimum_distance = float(
                user_input.get(
                    CONF_OSRM_MIN_TRIP_DISTANCE_KM,
                    DEFAULT_OSRM_MIN_TRIP_DISTANCE_KM,
                )
            )

            if enabled:
                try:
                    client = FordTriplogOSRMClient(
                        self.hass,
                        url,
                        radius_meters=radius,
                    )
                    result = await client.async_test_connection()
                except ValueError:
                    errors["base"] = "osrm_invalid_url"
                except FordTriplogOSRMConnectionError:
                    errors["base"] = "osrm_connection_failed"
                except FordTriplogOSRMResponseError:
                    errors["base"] = "osrm_invalid_response"
                else:
                    updated_options = dict(
                        context_entry.options
                    )
                    updated_options.update(
                        {
                            CONF_OSRM_ENABLED: True,
                            CONF_OSRM_URL: client.base_url,
                            CONF_OSRM_MATCH_RADIUS: radius,
                            CONF_OSRM_MIN_TRIP_DISTANCE_KM: minimum_distance,
                        }
                    )
                    self.hass.config_entries.async_update_entry(
                        context_entry,
                        options=updated_options,
                    )
                    self._osrm_connection_result = {
                        "status": "OK",
                        "url": client.base_url,
                        "radius": f"{radius:g}",
                        "road": str(result.get("name") or "—"),
                        "distance": (
                            f"{float(result['distance_m']):.1f}"
                            if result.get("distance_m") is not None
                            else "—"
                        ),
                    }
                    return await self.async_step_osrm_connection_result()
            else:
                updated_options = dict(
                    context_entry.options
                )
                updated_options.update(
                    {
                        CONF_OSRM_ENABLED: False,
                        CONF_OSRM_URL: url,
                        CONF_OSRM_MATCH_RADIUS: radius,
                        CONF_OSRM_MIN_TRIP_DISTANCE_KM: minimum_distance,
                    }
                )
                self.hass.config_entries.async_update_entry(
                    context_entry,
                    options=updated_options,
                )
                self._osrm_connection_result = {
                    "status": "Disabled",
                    "url": url or "—",
                    "radius": f"{radius:g}",
                    "road": "—",
                    "distance": "—",
                }
                return await self.async_step_osrm_connection_result()

        current_enabled = bool(
            context_config.get(
                CONF_OSRM_ENABLED,
                DEFAULT_OSRM_ENABLED,
            )
        )
        current_url = str(
            context_config.get(
                CONF_OSRM_URL,
                DEFAULT_OSRM_URL,
            )
        )
        current_radius = float(
            context_config.get(
                CONF_OSRM_MATCH_RADIUS,
                DEFAULT_OSRM_MATCH_RADIUS,
            )
        )
        current_minimum_distance = float(
            context_config.get(
                CONF_OSRM_MIN_TRIP_DISTANCE_KM,
                DEFAULT_OSRM_MIN_TRIP_DISTANCE_KM,
            )
        )

        return self.async_show_form(
            step_id="osrm_settings",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_OSRM_ENABLED,
                        default=current_enabled,
                    ): selector.BooleanSelector(),
                    vol.Required(
                        CONF_OSRM_URL,
                        default=current_url,
                    ): selector.TextSelector(
                        selector.TextSelectorConfig(
                            type=selector.TextSelectorType.URL,
                        )
                    ),
                    vol.Required(
                        CONF_OSRM_MATCH_RADIUS,
                        default=current_radius,
                    ): selector.NumberSelector(
                        selector.NumberSelectorConfig(
                            min=1,
                            max=100,
                            step=1,
                            unit_of_measurement="m",
                            mode=selector.NumberSelectorMode.BOX,
                        )
                    ),
                    vol.Required(
                        CONF_OSRM_MIN_TRIP_DISTANCE_KM,
                        default=current_minimum_distance,
                    ): selector.NumberSelector(
                        selector.NumberSelectorConfig(
                            min=0,
                            max=100,
                            step=0.5,
                            unit_of_measurement="km",
                            mode=selector.NumberSelectorMode.BOX,
                        )
                    ),
                }
            ),
            errors=errors,
        )

    async def async_step_osrm_connection_result(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show the local OSRM connection result."""

        if user_input is not None:
            return await self.async_step_settings()

        return self.async_show_form(
            step_id="osrm_connection_result",
            data_schema=vol.Schema({}),
            description_placeholders=self._osrm_connection_result,
        )


    async def async_step_route_tracker_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure the optional Route Tracker and select its source type."""

        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()
        current_enabled = bool(
            context_config.get(CONF_ROUTE_TRACKER_ENABLED, False)
        )
        current_source_type = str(
            context_config.get(
                CONF_ROUTE_SOURCE_TYPE,
                ROUTE_SOURCE_ABRP,
            )
            or ROUTE_SOURCE_ABRP
        )

        if user_input is not None:
            enabled = bool(
                user_input.get(CONF_ROUTE_TRACKER_ENABLED, False)
            )
            source_type = str(
                user_input.get(
                    CONF_ROUTE_SOURCE_TYPE,
                    ROUTE_SOURCE_ABRP,
                )
            )

            self._route_tracker_draft = {
                CONF_ROUTE_TRACKER_ENABLED: enabled,
                CONF_ROUTE_SOURCE_TYPE: source_type,
            }

            if not enabled:
                updated_options = dict(context_entry.options)
                updated_options.update(self._route_tracker_draft)

                self.hass.config_entries.async_update_entry(
                    context_entry,
                    options=updated_options,
                )
                self._route_tracker_draft = {}

                return await self.async_step_settings()

            return await self.async_step_route_tracker_source()

        return self.async_show_form(
            step_id="route_tracker_settings",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_ROUTE_TRACKER_ENABLED,
                        default=current_enabled,
                    ): selector.BooleanSelector(),
                    vol.Required(
                        CONF_ROUTE_SOURCE_TYPE,
                        default=current_source_type,
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=[
                                selector.SelectOptionDict(
                                    value=ROUTE_SOURCE_ABRP,
                                    label="ABRP",
                                ),
                                selector.SelectOptionDict(
                                    value=ROUTE_SOURCE_HA_GEOCODED,
                                    label=(
                                        "Home Assistant Companion App "
                                        "(Geocoded Location)"
                                    ),
                                ),
                                selector.SelectOptionDict(
                                    value=ROUTE_SOURCE_HA_DEVICE_TRACKER,
                                    label="Home Assistant Device Tracker (GPS)",
                                ),
                            ],
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        )
                    ),
                }
            ),
        )

    async def async_step_route_tracker_source(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Configure entities for the selected Route Tracker source."""

        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()

        if not self._route_tracker_draft:
            self._route_tracker_draft = {
                CONF_ROUTE_TRACKER_ENABLED: bool(
                    context_config.get(
                        CONF_ROUTE_TRACKER_ENABLED,
                        False,
                    )
                ),
                CONF_ROUTE_SOURCE_TYPE: str(
                    context_config.get(
                        CONF_ROUTE_SOURCE_TYPE,
                        ROUTE_SOURCE_ABRP,
                    )
                    or ROUTE_SOURCE_ABRP
                ),
            }

        source_type = str(
            self._route_tracker_draft.get(
                CONF_ROUTE_SOURCE_TYPE,
                ROUTE_SOURCE_ABRP,
            )
        )

        errors: dict[str, str] = {}
        if user_input is not None:
            if source_type == ROUTE_SOURCE_HA_GEOCODED:
                route_keys = (CONF_ROUTE_GEOCODED_ENTITY,)
            elif source_type == ROUTE_SOURCE_HA_DEVICE_TRACKER:
                route_keys = (CONF_ROUTE_DEVICE_TRACKER_ENTITY, CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY)
            else:
                route_keys = (
                    CONF_ROUTE_LATITUDE_ENTITY,
                    CONF_ROUTE_LONGITUDE_ENTITY,
                )
            if (
                source_type == ROUTE_SOURCE_HA_DEVICE_TRACKER
                and user_input.get(CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY) == user_input[CONF_ROUTE_DEVICE_TRACKER_ENTITY]
            ):
                errors["base"] = "duplicate_route_tracker"
            elif _contains_ford_triplog_input(self.hass, user_input, route_keys):
                errors["base"] = "ford_triplog_entity_not_allowed"
            else:
                updated_options = dict(context_entry.options)
                updated_options.update(self._route_tracker_draft)

                if source_type == ROUTE_SOURCE_ABRP:
                    updated_options[CONF_ROUTE_LATITUDE_ENTITY] = user_input[
                        CONF_ROUTE_LATITUDE_ENTITY
                    ]
                    updated_options[CONF_ROUTE_LONGITUDE_ENTITY] = user_input[
                        CONF_ROUTE_LONGITUDE_ENTITY
                    ]
                    updated_options.pop(CONF_ROUTE_GEOCODED_ENTITY, None)
                    updated_options.pop(CONF_ROUTE_DEVICE_TRACKER_ENTITY, None)

                elif source_type == ROUTE_SOURCE_HA_GEOCODED:
                    updated_options[CONF_ROUTE_GEOCODED_ENTITY] = user_input[
                        CONF_ROUTE_GEOCODED_ENTITY
                    ]
                    updated_options.pop(CONF_ROUTE_LATITUDE_ENTITY, None)
                    updated_options.pop(CONF_ROUTE_LONGITUDE_ENTITY, None)
                    updated_options.pop(CONF_ROUTE_DEVICE_TRACKER_ENTITY, None)

                elif source_type == ROUTE_SOURCE_HA_DEVICE_TRACKER:
                    updated_options[CONF_ROUTE_DEVICE_TRACKER_ENTITY] = user_input[
                        CONF_ROUTE_DEVICE_TRACKER_ENTITY
                    ]
                    updated_options.pop(CONF_ROUTE_LATITUDE_ENTITY, None)
                    updated_options.pop(CONF_ROUTE_LONGITUDE_ENTITY, None)
                    updated_options.pop(CONF_ROUTE_GEOCODED_ENTITY, None)

                updated_options[CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY] = (
                    user_input.get(CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY)
                    if source_type == ROUTE_SOURCE_HA_DEVICE_TRACKER else None
                )
                self.hass.config_entries.async_update_entry(
                    context_entry,
                    options=updated_options,
                )
                self._route_tracker_draft = {}

                return await self.async_step_settings()
        blocked_sensors = _ford_triplog_entities(self.hass, {"sensor"})
        blocked_trackers = _ford_triplog_entities(self.hass, {"device_tracker"})

        if source_type == ROUTE_SOURCE_HA_GEOCODED:
            schema = vol.Schema(
                {
                    vol.Required(
                        CONF_ROUTE_GEOCODED_ENTITY,
                        default=context_config.get(
                            CONF_ROUTE_GEOCODED_ENTITY,
                        ),
                    ): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="sensor",
                            exclude_entities=blocked_sensors,
                        )
                    ),
                }
            )
        elif source_type == ROUTE_SOURCE_HA_DEVICE_TRACKER:
            schema = vol.Schema(
                {
                    vol.Required(
                        CONF_ROUTE_DEVICE_TRACKER_ENTITY,
                        default=context_config.get(
                            CONF_ROUTE_DEVICE_TRACKER_ENTITY,
                        ),
                    ): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="device_tracker",
                            exclude_entities=blocked_trackers,
                        )
                    ),
                    vol.Optional(
                        CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY,
                        description={"suggested_value": context_config.get(CONF_ROUTE_SECONDARY_DEVICE_TRACKER_ENTITY)},
                    ): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="device_tracker",
                            exclude_entities=blocked_trackers,
                        )
                    ),
                }
            )
        else:
            schema = vol.Schema(
                {
                    vol.Required(
                        CONF_ROUTE_LATITUDE_ENTITY,
                        default=context_config.get(
                            CONF_ROUTE_LATITUDE_ENTITY,
                        ),
                    ): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="sensor",
                            exclude_entities=blocked_sensors,
                        )
                    ),
                    vol.Required(
                        CONF_ROUTE_LONGITUDE_ENTITY,
                        default=context_config.get(
                            CONF_ROUTE_LONGITUDE_ENTITY,
                        ),
                    ): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="sensor",
                            exclude_entities=blocked_sensors,
                        )
                    ),
                }
            )

        return self.async_show_form(
            step_id="route_tracker_source",
            data_schema=schema,
            errors=errors,
            description_placeholders={
                "source_type": source_type,
            },
        )


    async def async_step_costs_management(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show all vehicle cost management areas in one submenu."""
        return self.async_show_menu(
            step_id="costs_management",
            menu_options=[
                "financing_management",
                "insurance_management",
                "tax_management",
                "maintenance_management",
                "toll_management",
                "other_cost_management",
                "init",
            ],
            description_placeholders={"vehicle_name": self._context_vehicle_name()},
        )

    async def _async_financing_storage(self) -> FordTriplogVehicleFinancingStorage:
        """Return financing storage for the vehicle locked to this options flow."""
        vehicle_id = self._ensure_vehicle_context_id()
        if self._vehicle_financing_storage is None:
            base_path = Path(self.hass.config.path(".storage", STORAGE_DIR))
            self._vehicle_financing_storage = FordTriplogVehicleFinancingStorage(
                self.hass, base_path, vehicle_id
            )
            await self._vehicle_financing_storage.async_setup()
        return self._vehicle_financing_storage

    async def async_step_financing_management(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage vehicle financing contracts."""
        return self.async_show_menu(
            step_id="financing_management",
            menu_options=[
                "financing_add",
                "financing_edit",
                "financing_documents",
                "financing_delete",
                "costs_management",
            ],
            description_placeholders={"vehicle_name": self._context_vehicle_name()},
        )

    async def async_step_financing_add(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Choose manual financing entry or document-assisted entry."""
        self._selected_financing_id = None
        self._financing_prefill = {}
        self._financing_document = {}
        return self.async_show_menu(
            step_id="financing_add",
            menu_options=[
                "financing_add_leasing",
                "financing_upload",
                "financing_management",
            ],
        )

    async def async_step_financing_upload(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Upload a financing document and prefill the form from PDF text or OCR."""
        errors: dict[str, str] = {}
        if user_input is not None:
            uploaded_file_id = user_input["financing_file"]
            try:
                with process_uploaded_file(self.hass, uploaded_file_id) as uploaded_path:
                    docs = FordTriplogFinancingDocumentStorage(self.hass)
                    document = await docs.async_import(
                        uploaded_path, original_name=uploaded_path.name
                    )
                self._financing_document = {
                    "document_filename": document["filename"],
                    "document_original_name": document["original_filename"],
                }
                self._financing_prefill = {}
                extracted_text = ""
                is_pdf = str(document["media_type"]).lower() == "application/pdf"

                # Prefer the PDF text layer. This is faster and substantially
                # more accurate than OCR for digitally generated contracts.
                if is_pdf:
                    extracted_text = await self.hass.async_add_executor_job(
                        extract_pdf_text, document["content"]
                    )
                    if extracted_text.strip():
                        self._financing_prefill = extract_financing_fields(extracted_text)
                        _LOGGER.info(
                            "Financing PDF text extracted: document=%s chars=%s fields=%s",
                            document["original_filename"],
                            len(extracted_text),
                            sorted(self._financing_prefill),
                        )
                    else:
                        _LOGGER.info(
                            "Financing PDF has no usable text layer; using OCR fallback: %s",
                            document["original_filename"],
                        )

                # OCR remains the fallback for scanned/image-only PDFs and the
                # primary path for JPG/PNG/WEBP. For scanned PDFs render page 1
                # to PNG first; OCR services generally recognize that more
                # reliably than receiving the PDF container itself.
                if not extracted_text.strip() and bool(self._options.get(CONF_OCR_ENABLED, False)):
                    try:
                        ocr_content = document["content"]
                        ocr_filename = str(document["original_filename"])
                        ocr_media_type = str(document["media_type"])
                        if is_pdf:
                            ocr_content = await self.hass.async_add_executor_job(
                                render_pdf_page_png, document["content"], 0
                            )
                            if ocr_content:
                                ocr_filename = f"{Path(ocr_filename).stem}_page1.png"
                                ocr_media_type = "image/png"
                        ocr = await self._get_ocr_client().async_analyze(
                            filename=ocr_filename,
                            media_type=ocr_media_type,
                            content=ocr_content,
                        )
                        extracted_text = str(ocr.get("raw_text") or "").strip()
                        self._financing_prefill = extract_financing_fields(extracted_text)
                        _LOGGER.info(
                            "Financing OCR fallback completed: document=%s chars=%s fields=%s",
                            document["original_filename"],
                            len(extracted_text),
                            sorted(self._financing_prefill),
                        )
                    except (
                        FordTriplogOCRAuthenticationError,
                        FordTriplogOCRConnectionError,
                        FordTriplogOCRResponseError,
                        ImportError,
                        RuntimeError,
                        ValueError,
                    ):
                        # The document is already safely stored. Recognition is
                        # only a convenience; a failure never blocks manual entry.
                        _LOGGER.exception(
                            "Financing document recognition failed; continuing with manual review"
                        )
                return await self._async_step_leasing_form(None)
            except ValueError as err:
                # HA file_upload removes its temporary file when the upload
                # context is left. A repeated submit can therefore contain the
                # already-consumed upload id. If the document was imported on
                # the previous submit, continue with our persistent copy instead
                # of failing the financing flow.
                if str(err) == "File does not exist" and self._financing_document:
                    _LOGGER.debug(
                        "Financing upload temp file already consumed; using stored document %s",
                        self._financing_document.get("document_filename"),
                    )
                    return await self._async_step_leasing_form(None)
                _LOGGER.exception("Unable to import financing document")
                errors["base"] = "financing_document_import_failed"
            except (HomeAssistantError, OSError):
                _LOGGER.exception("Unable to import financing document")
                errors["base"] = "financing_document_import_failed"

        return self.async_show_form(
            step_id="financing_upload",
            data_schema=vol.Schema({
                vol.Required("financing_file"): selector.FileSelector(
                    selector.FileSelectorConfig(
                        accept=(
                            ".pdf,.jpg,.jpeg,.png,.webp,"
                            "application/pdf,image/jpeg,image/png,image/webp"
                        )
                    )
                )
            }),
            errors=errors,
            description_placeholders={
                "ocr_status": (
                    (await self._async_get_ui_translations())["contract_ocr_enabled"]
                    if bool(self._options.get(CONF_OCR_ENABLED, False))
                    else (await self._async_get_ui_translations())["contract_ocr_disabled"]
                )
            },
        )

    def _default_cost_currency(self) -> str:
        """Use HA's currency only as the default for newly entered vehicle costs.

        Existing records and explicitly recognized document currencies are never
        rewritten when Home Assistant's configured currency changes.
        """
        return str(self.hass.config.currency or "CHF").strip().upper() or "CHF"

    async def async_step_financing_add_leasing(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Add a leasing contract manually or from document suggestions."""
        self._selected_financing_id = None
        return await self._async_step_leasing_form(user_input)

    async def async_step_financing_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Select a financing contract to edit."""
        storage = await self._async_financing_storage()
        contracts = await storage.async_load()
        if not contracts:
            return self.async_abort(reason="no_financing_contracts")
        if user_input is not None:
            self._selected_financing_id = int(user_input["financing_id"])
            return await self._async_step_leasing_form(None)
        options = [
            selector.SelectOptionDict(
                value=str(item["financing_id"]),
                label=f"{item['financing_type'].title()} · {item['start_date']} · {item.get('provider') or '-'}",
            )
            for item in contracts
        ]
        return self.async_show_form(
            step_id="financing_edit",
            data_schema=vol.Schema({
                vol.Required("financing_id"): selector.SelectSelector(
                    selector.SelectSelectorConfig(options=options)
                )
            }),
        )

    async def async_step_financing_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Delete a financing contract after explicit selection."""
        storage = await self._async_financing_storage()
        contracts = await storage.async_load()
        if not contracts:
            return self.async_abort(reason="no_financing_contracts")
        if user_input is not None:
            financing_id = int(user_input["financing_id"])
            db_path = storage.database.db_path
            vehicle_id = storage.database.vehicle_id
            def _delete() -> None:
                import sqlite3
                with sqlite3.connect(db_path) as db:
                    db.execute(
                        "DELETE FROM vehicle_financing WHERE vehicle_id=? AND financing_id=?",
                        (vehicle_id, financing_id),
                    )
                    db.commit()
            await self.hass.async_add_executor_job(_delete)
            return await self.async_step_financing_management()
        options = [
            selector.SelectOptionDict(
                value=str(item["financing_id"]),
                label=f"{item['financing_type'].title()} · {item['start_date']} · {item.get('provider') or '-'}",
            )
            for item in contracts
        ]
        return self.async_show_form(
            step_id="financing_delete",
            data_schema=vol.Schema({
                vol.Required("financing_id"): selector.SelectSelector(
                    selector.SelectSelectorConfig(options=options)
                )
            }),
        )

    @staticmethod
    def _cost_form_validation_error(kind: str, error: Exception) -> tuple[str, str]:
        """Map storage validation failures to a field and translated error key."""
        message = str(error).lower()
        if kind in ("insurance", "tax"):
            if "valid_to before valid_from" in message:
                return "valid_to", "cost_invalid_date_range"
            if "invalid tax date" in message:
                return ("valid_from" if "valid_from" in message else "valid_to"), "cost_invalid_date"
            if "bad frequency" in message:
                return "payment_frequency", "cost_invalid_frequency"
            if "negative premium" in message or "negative annual tax" in message:
                return ("period_premium" if kind == "insurance" else "annual_tax"), "cost_negative_amount"
            if "could not convert string to float" in message or "invalid literal" in message:
                return ("period_premium" if kind == "insurance" else "annual_tax"), "cost_invalid_amount"
            if "invalid isoformat" in message or "does not match format" in message:
                return "base", "cost_invalid_date"
            return "base", f"{kind}_invalid"
        if kind == "financing":
            if "duration" in message or "month" in message:
                return "duration_months", "cost_invalid_duration"
            if "date" in message:
                return "start_date", "cost_invalid_date"
            return "base", "invalid_financing_data"
        return "base", "expense_invalid"

    async def _async_step_leasing_form(
        self, user_input: dict[str, Any] | None
    ) -> ConfigFlowResult:
        """Create or edit one leasing contract."""
        storage = await self._async_financing_storage()
        selected: dict[str, Any] | None = None
        if self._selected_financing_id is not None:
            selected = next(
                (x for x in await storage.async_load()
                 if int(x["financing_id"]) == self._selected_financing_id),
                None,
            )
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                data = dict(user_input)
                data["financing_type"] = "leasing"
                if self._selected_financing_id is not None:
                    data["financing_id"] = self._selected_financing_id
                elif self._financing_document:
                    data.update(self._financing_document)
                # Contract end is derived exclusively from start date + duration.
                # Never trust a manually edited/displayed end date.
                try:
                    data["start_date"] = normalize_user_date(data["start_date"])
                except ValueError:
                    errors["start_date"] = "cost_invalid_date"
                    raise ValueError("invalid start_date")
                data["end_date"] = _financing_add_months_iso(
                    data["start_date"], int(data["duration_months"])
                )
                # Empty optional text fields become NULL in SQLite.
                for key in ("provider", "contract_number", "notes"):
                    if not str(data.get(key) or "").strip():
                        data[key] = None
                for key in ("purchase_price", "residual_value", "interest_rate", "annual_mileage", "excess_km_rate"):
                    if data.get(key) in ("", None):
                        data[key] = None
                saved = await storage.async_save(data)
                calculate_leasing_summary(saved)
            except (ValueError, TypeError, KeyError) as err:
                field, code = self._cost_form_validation_error("financing", err)
                if not errors:
                    errors[field] = code
                _LOGGER.warning("Financing form validation failed: %s", err)
            else:
                self._selected_financing_id = None
                self._financing_prefill = {}
                self._financing_document = {}
                return await self.async_step_financing_management()

        def d(key: str, fallback: Any = "") -> Any:
            if user_input is not None and key in user_input:
                return user_input[key]
            if selected:
                return selected.get(key, fallback)
            return self._financing_prefill.get(key, fallback)

        # TextSelector defaults must be strings. Document parsers deliberately
        # return numeric types for calculations, so normalize only at the UI
        # boundary. This avoids Home Assistant's "expected str" validation.
        def text_d(key: str, fallback: str = "") -> str:
            value = d(key, fallback)
            return "" if value is None else str(value)

        start_date = d("start_date", None)
        duration = int(d("duration_months", 48) or 48)
        calculated_end = ""
        if start_date:
            try:
                calculated_end = _financing_add_months_iso(str(start_date), duration)
            except (ValueError, TypeError):
                calculated_end = ""

        schema_fields: dict[Any, Any] = {
            vol.Optional("provider", default=text_d("provider")): selector.TextSelector(),
            vol.Optional("contract_number", default=text_d("contract_number")): selector.TextSelector(),
        }
        if start_date:
            schema_fields[vol.Required("start_date", default=str(start_date))] = selector.TextSelector()
        else:
            schema_fields[vol.Required("start_date")] = selector.TextSelector()
        schema_fields.update({
            vol.Required("duration_months", default=duration): selector.NumberSelector(selector.NumberSelectorConfig(min=1, max=240, step=1, mode=selector.NumberSelectorMode.BOX)),
            # Displayed directly below duration for clarity. It is overwritten
            # from start_date + duration_months on every save.
            vol.Optional("end_date", default=calculated_end): selector.TextSelector(),
            vol.Optional("purchase_price", default=text_d("purchase_price")): selector.TextSelector(),
            vol.Required("first_payment", default=d("first_payment", 0)): selector.NumberSelector(selector.NumberSelectorConfig(min=0, step=0.01, mode=selector.NumberSelectorMode.BOX)),
            vol.Required("regular_payment", default=d("regular_payment", 0)): selector.NumberSelector(selector.NumberSelectorConfig(min=0, step=0.01, mode=selector.NumberSelectorMode.BOX)),
            vol.Required("number_of_payments", default=d("number_of_payments", 48)): selector.NumberSelector(selector.NumberSelectorConfig(min=1, max=240, step=1, mode=selector.NumberSelectorMode.BOX)),
            vol.Optional("residual_value", default=text_d("residual_value")): selector.TextSelector(),
            vol.Optional("interest_rate", default=text_d("interest_rate")): selector.TextSelector(),
            vol.Optional("annual_mileage", default=text_d("annual_mileage")): selector.TextSelector(),
            vol.Optional("excess_km_rate", default=text_d("excess_km_rate")): selector.TextSelector(),
            vol.Required("currency", default=d("currency", self._default_cost_currency())): selector.SelectSelector(selector.SelectSelectorConfig(options=["CHF", "EUR", "GBP", "USD"])),
            vol.Optional("notes", default=text_d("notes")): selector.TextSelector(selector.TextSelectorConfig(multiline=True)),
        })

        schema = vol.Schema(schema_fields)
        return self.async_show_form(step_id="financing_add_leasing" if selected is None else "financing_edit_leasing", data_schema=schema, errors=errors)

    async def async_step_financing_edit_leasing(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the edit leasing form submission."""
        return await self._async_step_leasing_form(user_input)

    async def async_step_financing_documents(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Select a financing contract whose additional documents are managed."""
        storage = await self._async_financing_storage()
        contracts = await storage.async_load()
        if not contracts:
            return self.async_abort(reason="no_financing_contracts")
        if user_input is not None:
            self._selected_financing_id = int(user_input["financing_id"])
            return await self.async_step_financing_documents_menu()
        options = [selector.SelectOptionDict(value=str(x["financing_id"]), label=f"{x['financing_type'].title()} · {x['start_date']} · {x.get('provider') or '-'}") for x in contracts]
        return self.async_show_form(step_id="financing_documents", data_schema=vol.Schema({vol.Required("financing_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))}))

    async def async_step_financing_documents_menu(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage additional documents for the selected financing contract."""
        if self._selected_financing_id is None:
            return await self.async_step_financing_documents()
        docs = FordTriplogFinancingDocumentStorage(self.hass)
        items = await docs.async_list_for_financing(self._selected_financing_id)
        return self.async_show_menu(
            step_id="financing_documents_menu",
            menu_options=["financing_document_view", "financing_document_add", "financing_document_delete", "financing_management"],
            description_placeholders={"document_count": str(len(items))},
        )

    async def async_step_financing_document_view(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Select and open the main contract or an additional financing document."""
        if self._selected_financing_id is None:
            return await self.async_step_financing_documents()
        storage = await self._async_financing_storage()
        contracts = await storage.async_load()
        contract = next((x for x in contracts if int(x["financing_id"]) == self._selected_financing_id), None)
        docs = FordTriplogFinancingDocumentStorage(self.hass)
        # dev8/dev9 could lose the DB link to the already persisted main
        # contract when the financing record was edited. Recover that orphaned
        # file once when it can be identified unambiguously.
        if contract and not contract.get("document_filename"):
            if await docs.async_recover_main_document(self._selected_financing_id):
                contracts = await storage.async_load()
                contract = next((x for x in contracts if int(x["financing_id"]) == self._selected_financing_id), None)
        items = await docs.async_list_for_financing(self._selected_financing_id)
        main_label = (await self._async_get_ui_translations())["financing_main_contract"]
        options: list[selector.SelectOptionDict] = []
        if contract and contract.get("document_filename"):
            options.append(selector.SelectOptionDict(
                value="main",
                label=f"{main_label} · {contract.get('document_original_name') or contract.get('document_filename')}",
            ))
        options.extend(
            selector.SelectOptionDict(
                value=str(x["document_id"]),
                label=f"{x['original_filename']} · {str(x['created_at'])[:10]}" + (f" · {x['note']}" if x.get("note") else ""),
            )
            for x in items
        )
        if not options:
            return await self.async_step_financing_documents_menu()
        if user_input is not None:
            ref = str(user_input["document_ref"])
            document_path = (
                f"/api/sunrise_ford_triplog/financing/{self._selected_financing_id}/documents/{ref}"
            )
            signed_path = async_sign_path(
                self.hass,
                document_path,
                timedelta(minutes=10),
                use_content_user=True,
            )
            try:
                base_url = get_url(
                    self.hass,
                    allow_internal=True,
                    allow_external=True,
                    allow_cloud=True,
                    allow_ip=True,
                    prefer_external=True,
                ).rstrip("/")
                self._selected_financing_document_url = f"{base_url}{signed_path}"
            except NoURLAvailableError:
                self._selected_financing_document_url = signed_path
            return await self.async_step_financing_document_open()
        return self.async_show_form(
            step_id="financing_document_view",
            data_schema=vol.Schema({
                vol.Required("document_ref"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))
            }),
        )

    async def async_step_financing_document_open(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Open a financing document using the same external-step pattern as receipts."""
        if not self._selected_financing_document_url:
            return await self.async_step_financing_documents_menu()
        return self.async_external_step(
            step_id="financing_document_open",
            url=self._selected_financing_document_url,
        )

    async def async_step_financing_document_add(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Attach an additional document without changing contract values."""
        errors: dict[str, str] = {}
        if self._selected_financing_id is None:
            return await self.async_step_financing_documents()
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass, user_input["financing_file"]) as uploaded_path:
                    docs = FordTriplogFinancingDocumentStorage(self.hass)
                    document = await docs.async_import(uploaded_path, original_name=uploaded_path.name)
                await docs.async_attach(
                    financing_id=self._selected_financing_id,
                    filename=document["filename"],
                    original_filename=document["original_filename"],
                    media_type=document["media_type"],
                    note=str(user_input.get("note") or "").strip() or None,
                )
                return await self.async_step_financing_documents_menu()
            except (ValueError, HomeAssistantError, OSError):
                _LOGGER.exception("Unable to attach financing document")
                errors["base"] = "financing_document_import_failed"
        return self.async_show_form(step_id="financing_document_add", data_schema=vol.Schema({
            vol.Required("financing_file"): selector.FileSelector(selector.FileSelectorConfig(accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp")),
            vol.Optional("note"): selector.TextSelector(),
        }), errors=errors)

    async def async_step_financing_document_delete(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Delete one additional financing document."""
        if self._selected_financing_id is None:
            return await self.async_step_financing_documents()
        docs = FordTriplogFinancingDocumentStorage(self.hass)
        items = await docs.async_list_for_financing(self._selected_financing_id)
        if not items:
            return await self.async_step_financing_documents_menu()
        if user_input is not None:
            await docs.async_delete_attachment(int(user_input["document_id"]), self._selected_financing_id)
            return await self.async_step_financing_documents_menu()
        options = [selector.SelectOptionDict(value=str(x["document_id"]), label=f"{x['original_filename']} · {x['created_at'][:10]}") for x in items]
        return self.async_show_form(step_id="financing_document_delete", data_schema=vol.Schema({vol.Required("document_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))}))

    async def _async_insurance_storage(self) -> FordTriplogVehicleInsuranceStorage:
        """Return insurance storage for the selected vehicle."""
        if self._vehicle_insurance_storage is None:
            self._vehicle_insurance_storage = FordTriplogVehicleInsuranceStorage(
                self.hass,
                Path(self.hass.config.path(".storage", STORAGE_DIR)),
                self._ensure_vehicle_context_id(),
            )
            await self._vehicle_insurance_storage.async_setup()
        return self._vehicle_insurance_storage

    async def async_step_insurance_management(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage vehicle insurance periods and payment schedules."""
        return self.async_show_menu(
            step_id="insurance_management",
            menu_options=["insurance_document_upload", "insurance_add", "insurance_edit", "insurance_delete", "costs_management"],
            description_placeholders={"vehicle_name": self._context_vehicle_name()},
        )

    async def async_step_insurance_document_upload(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Import an insurance policy/invoice and prefill insurance values."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass, user_input["insurance_file"]) as uploaded_path:
                    docs = FordTriplogVehicleDocumentStorage(self.hass)
                    document = await docs.async_import(uploaded_path, original_name=uploaded_path.name)
                text = ""
                is_pdf = str(document["media_type"]).lower() == "application/pdf"
                if is_pdf:
                    text = await self.hass.async_add_executor_job(extract_pdf_text, document["content"])
                if not text.strip() and bool(self._options.get(CONF_OCR_ENABLED, False)):
                    content = document["content"]; name = document["original_filename"]; media = document["media_type"]
                    if is_pdf:
                        content = await self.hass.async_add_executor_job(render_pdf_page_png, document["content"], 0)
                        name = f"{Path(name).stem}_page1.png"; media = "image/png"
                    if content:
                        ocr = await self._get_ocr_client().async_analyze(filename=name, media_type=media, content=content)
                        text = str(ocr.get("raw_text") or "")
                self._insurance_prefill = extract_insurance_fields(text, str(user_input.get("document_type") or "insurance_policy"))
                doc_type = str(user_input.get("document_type") or "insurance_policy")
                await docs.async_attach(self._ensure_vehicle_context_id(), document["filename"], document["original_filename"], document["media_type"], doc_type, (await self._async_get_ui_translations())["insurance_import_note"])
                _LOGGER.info("Insurance document parsed: document=%s fields=%s", document["original_filename"], sorted(self._insurance_prefill))
                self._selected_insurance_id = None
                return await self.async_step_insurance_form()
            except (ValueError, HomeAssistantError, OSError, FordTriplogOCRAuthenticationError, FordTriplogOCRConnectionError, FordTriplogOCRResponseError):
                _LOGGER.exception("Unable to import insurance document")
                errors["base"] = "insurance_document_import_failed"
        ui_text = await self._async_get_ui_translations()
        types = [
            selector.SelectOptionDict(value="insurance_policy", label=ui_text["insurance_doc_policy"]),
            selector.SelectOptionDict(value="insurance_invoice", label=ui_text["insurance_doc_invoice"]),
            selector.SelectOptionDict(value="insurance_other", label=ui_text["insurance_doc_other"]),
        ]
        return self.async_show_form(step_id="insurance_document_upload", data_schema=vol.Schema({
            vol.Required("insurance_file"): selector.FileSelector(selector.FileSelectorConfig(accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp")),
            vol.Required("document_type", default="insurance_policy"): selector.SelectSelector(selector.SelectSelectorConfig(options=types)),
        }), errors=errors)

    async def async_step_insurance_add(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Add an insurance period."""
        self._selected_insurance_id = None
        return await self.async_step_insurance_form(user_input)

    async def async_step_insurance_edit(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Select an insurance period to edit."""
        store = await self._async_insurance_storage()
        items = await store.async_load()
        if not items:
            return self.async_abort(reason="no_insurance_entries")
        if user_input is not None:
            self._selected_insurance_id = int(user_input["insurance_id"])
            return await self.async_step_insurance_form()
        options = [selector.SelectOptionDict(
            value=str(x["insurance_id"]),
            label=f"{x.get('provider') or '-'} · {x['valid_from']} – {x['valid_to']} · {x['period_premium']:.2f} {x['currency']}",
        ) for x in items]
        return self.async_show_form(step_id="insurance_edit", data_schema=vol.Schema({
            vol.Required("insurance_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))
        }))

    async def async_step_insurance_delete(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Delete an insurance period."""
        store = await self._async_insurance_storage()
        items = await store.async_load()
        if not items:
            return self.async_abort(reason="no_insurance_entries")
        if user_input is not None:
            await store.async_delete(int(user_input["insurance_id"]))
            return await self.async_step_insurance_management()
        options = [selector.SelectOptionDict(
            value=str(x["insurance_id"]),
            label=f"{x.get('provider') or '-'} · {x['valid_from']} – {x['valid_to']}",
        ) for x in items]
        return self.async_show_form(step_id="insurance_delete", data_schema=vol.Schema({
            vol.Required("insurance_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))
        }))

    async def async_step_insurance_form(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Create or edit one insurance period."""
        store = await self._async_insurance_storage()
        existing: dict[str, Any] = {}
        if self._selected_insurance_id is not None:
            existing = next((x for x in await store.async_load() if int(x["insurance_id"]) == self._selected_insurance_id), {})
        if self._selected_insurance_id is None and self._insurance_prefill:
            existing = dict(self._insurance_prefill)
        errors: dict[str, str] = {}
        if user_input is not None:
            # Retain submitted values even if the backend rejects the save.
            existing.update(user_input)
            try:
                data = dict(user_input)
                if self._selected_insurance_id is not None:
                    data["insurance_id"] = self._selected_insurance_id
                for date_field in ("valid_from", "valid_to", "first_payment_date"):
                    raw_date = str(data.get(date_field) or "").strip()
                    if not raw_date and date_field == "first_payment_date":
                        data[date_field] = None
                        continue
                    try:
                        data[date_field] = normalize_user_date(raw_date)
                    except ValueError:
                        errors[date_field] = "cost_invalid_date"
                if errors:
                    raise ValueError("invalid_form_dates")
                await store.async_save(data)
                self._selected_insurance_id = None
                self._insurance_prefill = {}
                return await self.async_step_insurance_management()
            except (ValueError, TypeError) as err:
                field, code = self._cost_form_validation_error("insurance", err)
                if not errors:
                    errors[field] = code
                _LOGGER.warning("Insurance form validation failed: %s", err)
        ui_text = await self._async_get_ui_translations()
        payment_options = [
            selector.SelectOptionDict(value=value, label=ui_text[f"frequency_{value}"])
            for value in ("monthly", "quarterly", "semiannual", "annual", "single", "individual")
        ]
        def txt(key: str, default: str = "") -> str:
            value = existing.get(key)
            return default if value is None else str(value)
        schema = vol.Schema({
            vol.Optional("provider", default=txt("provider")): selector.TextSelector(),
            vol.Optional("policy_number", default=txt("policy_number")): selector.TextSelector(),
            vol.Required("valid_from", default=txt("valid_from")): selector.TextSelector(),
            vol.Required("valid_to", default=txt("valid_to")): selector.TextSelector(),
            vol.Required("period_premium", default=txt("period_premium", "0")): selector.TextSelector(),
            vol.Required("currency", default=txt("currency", self._default_cost_currency())): selector.TextSelector(),
            vol.Required("payment_frequency", default=txt("payment_frequency", "annual")): selector.SelectSelector(selector.SelectSelectorConfig(options=payment_options)),
            vol.Optional("payment_amount", default=txt("payment_amount")): selector.TextSelector(),
            vol.Optional("first_payment_date", default=txt("first_payment_date")): selector.TextSelector(),
            vol.Optional("notes", default=txt("notes")): selector.TextSelector(),
        })
        return self.async_show_form(step_id="insurance_form", data_schema=schema, errors=errors)

    async def _async_tax_storage(self) -> FordTriplogVehicleTaxStorage:
        """Return road-tax storage for the selected vehicle."""
        if self._vehicle_tax_storage is None:
            self._vehicle_tax_storage = FordTriplogVehicleTaxStorage(
                self.hass,
                Path(self.hass.config.path(".storage", STORAGE_DIR)),
                self._ensure_vehicle_context_id(),
            )
            await self._vehicle_tax_storage.async_setup()
        return self._vehicle_tax_storage

    async def async_step_tax_management(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage annual road-tax TCO bases."""
        return self.async_show_menu(
            step_id="tax_management",
            menu_options=["tax_add", "tax_edit", "tax_delete", "costs_management"],
            description_placeholders={"vehicle_name": self._context_vehicle_name()},
        )

    async def async_step_tax_add(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._selected_tax_id = None
        return await self.async_step_tax_form(user_input)

    async def async_step_tax_edit(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        store = await self._async_tax_storage()
        items = await store.async_load()
        if not items:
            return self.async_abort(reason="no_tax_entries")
        if user_input is not None:
            self._selected_tax_id = int(user_input["tax_id"])
            return await self.async_step_tax_form()
        options = [selector.SelectOptionDict(
            value=str(x["tax_id"]),
            label=f"{x['valid_from']} – {x['valid_to']} · {x['annual_tax']:.2f} {x['currency']}",
        ) for x in items]
        return self.async_show_form(step_id="tax_edit", data_schema=vol.Schema({
            vol.Required("tax_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))
        }))

    async def async_step_tax_delete(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        store = await self._async_tax_storage()
        items = await store.async_load()
        if not items:
            return self.async_abort(reason="no_tax_entries")
        if user_input is not None:
            await store.async_delete(int(user_input["tax_id"]))
            return await self.async_step_tax_management()
        options = [selector.SelectOptionDict(
            value=str(x["tax_id"]),
            label=f"{x['valid_from']} – {x['valid_to']} · {x['annual_tax']:.2f} {x['currency']}",
        ) for x in items]
        return self.async_show_form(step_id="tax_delete", data_schema=vol.Schema({
            vol.Required("tax_id"): selector.SelectSelector(selector.SelectSelectorConfig(options=options))
        }))

    async def async_step_tax_form(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        store = await self._async_tax_storage()
        existing: dict[str, Any] = {}
        tax_id = getattr(self, "_selected_tax_id", None)
        if tax_id is not None:
            existing = next((x for x in await store.async_load() if int(x["tax_id"]) == tax_id), {})
        errors: dict[str, str] = {}
        if user_input is not None:
            # Retain submitted values even if the backend rejects the save.
            existing.update(user_input)
            try:
                data = dict(user_input)
                if tax_id is not None:
                    data["tax_id"] = tax_id
                for date_field in ("valid_from", "valid_to"):
                    raw_date = str(data.get(date_field) or "").strip()
                    if not raw_date and date_field == "first_payment_date":
                        data[date_field] = None
                        continue
                    try:
                        data[date_field] = normalize_user_date(raw_date)
                    except ValueError:
                        errors[date_field] = "cost_invalid_date"
                if errors:
                    raise ValueError("invalid_form_dates")
                await store.async_save(data)
                self._selected_tax_id = None
                return await self.async_step_tax_management()
            except (ValueError, TypeError) as err:
                field, code = self._cost_form_validation_error("tax", err)
                if not errors:
                    errors[field] = code
                _LOGGER.warning("Tax form validation failed: %s", err)
        def txt(key: str, default: str = "") -> str:
            value = existing.get(key)
            return default if value is None else str(value)
        schema = vol.Schema({
            vol.Required("valid_from", default=txt("valid_from")): selector.TextSelector(),
            vol.Required("valid_to", default=txt("valid_to")): selector.TextSelector(),
            vol.Required("annual_tax", default=txt("annual_tax", "0")): selector.TextSelector(),
            vol.Required("currency", default=txt("currency", self._default_cost_currency())): selector.TextSelector(),
            vol.Optional("authority", default=txt("authority")): selector.TextSelector(),
            vol.Optional("notes", default=txt("notes")): selector.TextSelector(),
        })
        return self.async_show_form(step_id="tax_form", data_schema=schema, errors=errors)


    async def _async_expense_storage(self) -> FordTriplogVehicleExpenseStorage:
        if self._vehicle_expense_storage is None:
            vehicle_id = self._ensure_vehicle_context_id()
            self._vehicle_expense_storage = FordTriplogVehicleExpenseStorage(self.hass, Path(self.hass.config.path(".storage", STORAGE_DIR)), vehicle_id)
            await self._vehicle_expense_storage.async_setup()
        return self._vehicle_expense_storage

    async def async_step_maintenance_management(self, user_input=None):
        self._expense_group="maintenance"; return await self._async_expense_menu("maintenance_management")
    async def async_step_toll_management(self, user_input=None):
        self._expense_group="toll"; return await self._async_expense_menu("toll_management")
    async def async_step_other_cost_management(self, user_input=None):
        self._expense_group="other"; return await self._async_expense_menu("other_cost_management")
    async def _async_expense_menu(self, step_id):
        return self.async_show_menu(step_id=step_id,menu_options=["expense_add","expense_receipt_scan","expense_edit","expense_delete","expense_receipt_view","expense_receipt_delete","costs_management"],description_placeholders={"vehicle_name":self._context_vehicle_name()})

    async def async_step_expense_receipt_scan(self, user_input=None):
        """Read a cost invoice into editable suggestions; never save automatically."""
        errors = {}
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass, user_input["receipt_file"]) as uploaded_path:
                    docs = FordTriplogVehicleDocumentStorage(self.hass)
                    document = await docs.async_import(
                        uploaded_path, original_name=uploaded_path.name
                    )

                # Save the uploaded document only as a pending attachment.
                # The user must still review and explicitly save the expense.
                self._selected_expense_id = None
                self._expense_prefill = {}
                self._pending_expense_document = document
                self._expense_recognition_status = "no_text"
                text = ""
                is_pdf = str(document["media_type"]).lower() == "application/pdf"
                if is_pdf:
                    text = await self.hass.async_add_executor_job(
                        extract_pdf_text, document["content"]
                    )
                    if text.strip():
                        self._expense_recognition_status = "pdf_text"

                if not text.strip() and bool(self._options.get(CONF_OCR_ENABLED, False)):
                    try:
                        content = document["content"]
                        name = str(document["original_filename"])
                        media_type = str(document["media_type"])
                        if is_pdf:
                            # The external service can handle PDFs directly
                            # when the optional local PDF renderer is missing.
                            try:
                                rendered = await self.hass.async_add_executor_job(
                                    render_pdf_page_png, content, 0
                                )
                                if rendered:
                                    content = rendered
                                    name = f"{Path(name).stem}_page1.png"
                                    media_type = "image/png"
                            except (ImportError, RuntimeError):
                                _LOGGER.debug(
                                    "PDF renderer unavailable; sending original PDF to OCR"
                                )

                        ocr = await self._get_ocr_client().async_analyze(
                            filename=name,
                            media_type=media_type,
                            content=content,
                        )
                        text = str(ocr.get("raw_text") or "")
                        if text.strip():
                            self._expense_recognition_status = "ocr"
                    except (
                        FordTriplogOCRAuthenticationError,
                        FordTriplogOCRConnectionError,
                        FordTriplogOCRResponseError,
                        ImportError,
                        RuntimeError,
                        ValueError,
                        TimeoutError,
                    ):
                        # OCR is optional, and recognition must never book
                        # expenses or prevent the manual review form.
                        _LOGGER.exception(
                            "Expense receipt OCR unavailable; manual review continues"
                        )
                        self._expense_recognition_status = "ocr_failed"

                self._expense_prefill = await self.hass.async_add_executor_job(
                    extract_expense_fields, text, self._expense_group
                )
                self._expense_receipt_plate = str(
                    self._expense_prefill.pop("receipt_registration", "") or ""
                )
                self._expense_receipt_model = str(
                    self._expense_prefill.pop("receipt_vehicle_model", "") or ""
                )
                _LOGGER.info(
                    "Expense document analysed: filename=%s extraction=%s fields=%s",
                    document["original_filename"],
                    self._expense_recognition_status,
                    sorted(self._expense_prefill),
                )
                return await self.async_step_expense_form()
            except ValueError as err:
                if (
                    str(err) == "File does not exist"
                    and getattr(self, "_pending_expense_document", None)
                ):
                    return await self.async_step_expense_form()
                _LOGGER.exception("Unable to import expense receipt")
                errors["base"] = "vehicle_document_import_failed"
            except (OSError, HomeAssistantError, TypeError):
                _LOGGER.exception("Unable to import expense receipt")
                errors["base"] = "vehicle_document_import_failed"

        return self.async_show_form(
            step_id="expense_receipt_scan",
            data_schema=vol.Schema({
                vol.Required("receipt_file"): selector.FileSelector(
                    selector.FileSelectorConfig(
                        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                    )
                )
            }),
            errors=errors,
        )
    async def async_step_expense_add(self,user_input=None):
        self._expense_prefill = {}
        self._expense_recognition_status = ""
        self._expense_receipt_plate = ""
        self._expense_receipt_model = ""
        self._selected_expense_id=None
        # A pending receipt belongs only to the current expense form session.
        self._pending_expense_document = None
        return await self.async_step_expense_form(user_input)
    async def async_step_expense_edit(self,user_input=None):
        store=await self._async_expense_storage(); items=await store.async_load(self._expense_group)
        if not items:return self.async_abort(reason="no_expense_entries")
        if user_input is not None:
            self._selected_expense_id=int(user_input["expense_selection"]); self._pending_expense_document = None; self._expense_prefill = {}; self._expense_recognition_status = ""; self._expense_receipt_plate = ""; self._expense_receipt_model = ""; return await self.async_step_expense_form()
        items = sorted(items, key=expense_sort_key, reverse=True)
        opts = [
            selector.SelectOptionDict(
                value=str(x["expense_id"]),
                label=format_expense_choice(
                    x, self._expense_group, self.hass.config.language or "en"
                ),
            )
            for x in items
        ]
        return self.async_show_form(step_id="expense_edit",data_schema=vol.Schema({vol.Required("expense_selection"):selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))
    async def async_step_expense_delete(self,user_input=None):
        store=await self._async_expense_storage(); items=await store.async_load(self._expense_group)
        if not items:return self.async_abort(reason="no_expense_entries")
        if user_input is not None:
            await store.async_delete(int(user_input["expense_selection"])); return await self._async_expense_menu({"maintenance":"maintenance_management","toll":"toll_management","other":"other_cost_management"}[self._expense_group])
        items = sorted(items, key=expense_sort_key, reverse=True)
        opts = [
            selector.SelectOptionDict(
                value=str(x["expense_id"]),
                label=format_expense_choice(
                    x, self._expense_group, self.hass.config.language or "en"
                ),
            )
            for x in items
        ]
        return self.async_show_form(step_id="expense_delete",data_schema=vol.Schema({vol.Required("expense_selection"):selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))
    async def _async_expense_receipt_items(self):
        store=await self._async_expense_storage()
        expenses=await store.async_load(self._expense_group)
        expense_ids={int(x["expense_id"]):x for x in expenses}
        docs=FordTriplogVehicleDocumentStorage(self.hass)
        vid=self._ensure_vehicle_context_id()
        items=await docs.async_list(vid)
        result=[]
        for doc in items:
            dtype=str(doc.get("document_type") or "")
            if not dtype.startswith("expense_"):
                continue
            try: eid=int(dtype.split("_",1)[1])
            except (ValueError,IndexError): continue
            expense=expense_ids.get(eid)
            if expense is not None: result.append((doc,expense))
        return result

    async def async_step_expense_receipt_view(self,user_input=None):
        pairs=await self._async_expense_receipt_items()
        if not pairs: return await self._async_expense_menu({"maintenance":"maintenance_management","toll":"toll_management","other":"other_cost_management"}[self._expense_group])
        if user_input is not None:
            vid=self._ensure_vehicle_context_id(); ref=str(user_input["document_id"])
            path=f"/api/sunrise_ford_triplog/vehicle/{vid}/documents/{ref}"; signed=async_sign_path(self.hass,path,timedelta(minutes=10),use_content_user=True)
            try:self._selected_vehicle_document_url=f"{get_url(self.hass,allow_internal=True,allow_external=True,allow_cloud=True,allow_ip=True,prefer_external=True).rstrip('/')}{signed}"
            except NoURLAvailableError:self._selected_vehicle_document_url=signed
            return await self.async_step_vehicle_document_open()
        opts=[selector.SelectOptionDict(value=str(doc["document_id"]),label=f"{exp.get('expense_date') or exp.get('expense_year') or exp.get('valid_from') or '—'} · {exp.get('category')} · {doc.get('original_filename')}") for doc,exp in pairs]
        return self.async_show_form(step_id="expense_receipt_view",data_schema=vol.Schema({vol.Required("document_id"):selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))

    async def async_step_expense_receipt_delete(self,user_input=None):
        pairs=await self._async_expense_receipt_items(); docs=FordTriplogVehicleDocumentStorage(self.hass); vid=self._ensure_vehicle_context_id()
        if not pairs: return await self._async_expense_menu({"maintenance":"maintenance_management","toll":"toll_management","other":"other_cost_management"}[self._expense_group])
        if user_input is not None:
            await docs.async_delete(vid,int(user_input["document_id"]))
            return await self._async_expense_menu({"maintenance":"maintenance_management","toll":"toll_management","other":"other_cost_management"}[self._expense_group])
        opts=[selector.SelectOptionDict(value=str(doc["document_id"]),label=f"{exp.get('expense_date') or exp.get('expense_year') or exp.get('valid_from') or '—'} · {exp.get('category')} · {doc.get('original_filename')}") for doc,exp in pairs]
        return self.async_show_form(step_id="expense_receipt_delete",data_schema=vol.Schema({vol.Required("document_id"):selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))

    async def async_step_expense_form(self, user_input=None):
        """Create or edit a variable vehicle expense without losing entered values."""
        store = await self._async_expense_storage()
        existing = {}
        eid = self._selected_expense_id
        if eid is not None:
            existing = next((x for x in await store.async_load(self._expense_group) if int(x["expense_id"]) == eid), {})

        errors = {}
        receipt_plate = self._expense_receipt_plate if eid is None else ""
        selected_plate = ""
        if receipt_plate:
            try:
                selected_details = await FordTriplogVehicleDocumentStorage(
                    self.hass
                ).async_get_details(self._ensure_vehicle_context_id()) or {}
                selected_plate = str(selected_details.get("registration_number") or "")
            except (OSError, ValueError, TypeError):
                _LOGGER.exception("Unable to read selected vehicle registration")
        vehicle_check = compare_receipt_registration(receipt_plate, selected_plate)
        form_values = dict(existing)
        if eid is None and self._expense_prefill:
            form_values.update(self._expense_prefill)
        if user_input is not None:
            # Keep the submitted values when validation fails. File upload objects are
            # intentionally not reused as defaults because HA FileSelector cannot do so.
            form_values.update({k: v for k, v in user_input.items() if k != "receipt_file"})
            try:
                if vehicle_check == "mismatch" and not user_input.get(
                    "confirm_receipt_vehicle", False
                ):
                    raise ValueError("expense_vehicle_mismatch_unconfirmed")
                # Persist a newly selected receipt *before* validating the other
                # fields. Home Assistant's upload token is temporary and cannot
                # safely be submitted a second time after a validation error.
                # The persistent copy stays pending until the expense itself is
                # successfully saved, then it is attached to that expense.
                upload_id = user_input.get("receipt_file")
                if upload_id and not getattr(self, "_pending_expense_document", None):
                    with process_uploaded_file(self.hass, upload_id) as uploaded_path:
                        docs = FordTriplogVehicleDocumentStorage(self.hass)
                        self._pending_expense_document = await docs.async_import(
                            uploaded_path, original_name=uploaded_path.name
                        )

                data = dict(user_input)
                data.pop("receipt_file", None)
                data.pop("confirm_receipt_vehicle", None)
                data["expense_group"] = self._expense_group
                if eid is not None:
                    data["expense_id"] = eid
                saved = await store.async_save(data)
                pending_doc = getattr(self, "_pending_expense_document", None)
                if pending_doc:
                    docs = FordTriplogVehicleDocumentStorage(self.hass)
                    await docs.async_attach(
                        self._ensure_vehicle_context_id(), pending_doc["filename"], pending_doc["original_filename"],
                        pending_doc["media_type"], f"expense_{saved['expense_id']}",
                        str(user_input.get("notes") or "").strip() or None,
                    )
                    self._pending_expense_document = None
                self._selected_expense_id = None
                self._expense_prefill = {}
                self._expense_recognition_status = ""
                self._expense_receipt_plate = ""
                self._expense_receipt_model = ""
                return await self._async_expense_menu({"maintenance":"maintenance_management","toll":"toll_management","other":"other_cost_management"}[self._expense_group])
            except ValueError as err:
                # Storage returns stable field-oriented validation codes in the exception.
                code = str(err)
                field_map = {
                    "category_required": "category", "invalid_category": "category",
                    "amount_required": "amount", "invalid_amount": "amount", "negative_amount": "amount",
                    "invalid_expense_date": "expense_date", "invalid_year": "expense_year",
                    "missing_date_or_year": "expense_date", "missing_toll_date_or_year": "expense_year",
                    "invalid_valid_from": "valid_from", "invalid_valid_to": "valid_to",
                    "both_validity_dates_required": "valid_to", "invalid_validity_range": "valid_to",
                    "invalid_odometer": "odometer_km",
                }
                if code == "expense_vehicle_mismatch_unconfirmed":
                    errors["base"] = code
                else:
                    errors[field_map.get(code, "base")] = f"expense_{code}" if code in field_map else "expense_invalid"
            except (TypeError, HomeAssistantError, OSError):
                errors["base"] = "expense_invalid"

        def v(k, d=""):
            value = form_values.get(k)
            return d if value is None else str(value)

        lang = (self.hass.config.language or "en").lower().split("-")[0]
        labels = {
          "de": {
            "maintenance":[("service","Service"),("repair","Reparatur"),("tires","Reifen / Räder"),("wear","Verschleissteile"),("care","Fahrzeugpflege"),("accessories","Zubehör"),("other","Sonstiges")],
            "toll":[("vignette","Vignette"),("road_toll","Strassenmaut"),("tunnel_pass","Tunnel / Pass"),("bridge","Brücke"),("ferry","Fähre"),("other","Sonstiges")],
            "other":[("registration_document","Fahrzeugausweis / Zulassung"),("plates","Kontrollschilder"),("mutation","Mutation"),("admin_fee","Administrative Gebühr"),("roadside_assistance","Pannenhilfe"),("other","Sonstiges")]},
          "en": {
            "maintenance":[("service","Service"),("repair","Repair"),("tires","Tyres / wheels"),("wear","Wear parts"),("care","Vehicle care"),("accessories","Accessories"),("other","Other")],
            "toll":[("vignette","Vignette"),("road_toll","Road toll"),("tunnel_pass","Tunnel / mountain pass"),("bridge","Bridge"),("ferry","Ferry"),("other","Other")],
            "other":[("registration_document","Registration document"),("plates","Licence plates"),("mutation","Registration change"),("admin_fee","Administrative fee"),("roadside_assistance","Roadside assistance"),("other","Other")]},
          "pl": {
            "maintenance":[("service","Serwis"),("repair","Naprawa"),("tires","Opony / koła"),("wear","Części eksploatacyjne"),("care","Pielęgnacja pojazdu"),("accessories","Akcesoria"),("other","Inne")],
            "toll":[("vignette","Winieta"),("road_toll","Opłata drogowa"),("tunnel_pass","Tunel / przełęcz"),("bridge","Most"),("ferry","Prom"),("other","Inne")],
            "other":[("registration_document","Dowód rejestracyjny / rejestracja"),("plates","Tablice rejestracyjne"),("mutation","Zmiana rejestracyjna"),("admin_fee","Opłata administracyjna"),("roadside_assistance","Pomoc drogowa"),("other","Inne")]}}
        opts = [selector.SelectOptionDict(value=a, label=b) for a,b in labels.get(lang, labels["en"])[self._expense_group]]
        category_default = v("category")
        if category_default not in {x[0] for x in labels["en"][self._expense_group]}:
            category_default = opts[0]["value"]
        # HA shows the receipt check in the visible form description.
        # Only a genuine mismatch needs an extra confirmation field.
        schema = {}
        if vehicle_check == "mismatch":
            schema[vol.Optional(
                "confirm_receipt_vehicle",
                default=bool(form_values.get("confirm_receipt_vehicle", False)),
            )] = selector.BooleanSelector()

        schema.update({
            vol.Required("category", default=category_default): selector.SelectSelector(selector.SelectSelectorConfig(options=opts)),
            vol.Optional("description", default=v("description")): selector.TextSelector(),
            vol.Required("amount", default=v("amount", "" if getattr(self, "_pending_expense_document", None) else "0")): selector.TextSelector(),
            vol.Required("currency", default=v("currency", self._default_cost_currency())): selector.TextSelector(),
        })
        date_value = v("expense_date").strip()
        if date_value:
            schema[vol.Optional("expense_date", default=date_value)] = selector.DateSelector()
        else:
            schema[vol.Optional("expense_date")] = selector.DateSelector()
        if not date_value:
            schema[vol.Optional("expense_year", default=v("expense_year"))] = selector.TextSelector()
        schema[vol.Optional("provider", default=v("provider"))] = selector.TextSelector()
        if (not self._expense_recognition_status) or v("country"):
            schema[vol.Optional("country", default=v("country"))] = selector.TextSelector()
        schema[vol.Optional("odometer_km", default=v("odometer_km"))] = selector.TextSelector()
        if self._expense_group == "toll" or v("valid_from") or v("valid_to"):
            for field in ("valid_from", "valid_to"):
                date_default = v(field).strip()
                key = (
                    vol.Optional(field, default=date_default)
                    if date_default else vol.Optional(field)
                )
                schema[key] = selector.DateSelector()
        if (not self._expense_recognition_status) or v("notes"):
            schema[vol.Optional("notes", default=v("notes"))] = selector.TextSelector()
        if not getattr(self, "_pending_expense_document", None):
            schema[vol.Optional("receipt_file")] = selector.FileSelector(
                selector.FileSelectorConfig(
                    accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                )
            )
        is_german = lang == "de"
        if vehicle_check == "match":
            check_text = (
                f"Beleg-Kontrollschild {receipt_plate} stimmt mit dem ausgewählten Fahrzeug überein."
                if is_german else
                f"Receipt plate {receipt_plate} matches the selected vehicle."
            )
        elif vehicle_check == "mismatch":
            check_text = (
                f"ACHTUNG: Beleg-Kontrollschild {receipt_plate} stimmt nicht mit "
                f"dem Fahrzeug-Kontrollschild {selected_plate} überein. "
                f"Zuordnung nur nach ausdrücklicher Bestätigung!"
                if is_german else
                f"WARNING: Receipt plate {receipt_plate} differs from the "
                f"selected vehicle plate {selected_plate}. Explicit confirmation is required."
            )
        elif vehicle_check == "unverified":
            check_text = (
                f"Beleg-Kontrollschild {receipt_plate}: Beim ausgewählten Fahrzeug "
                f"ist kein Kontrollschild hinterlegt. Bitte Zuordnung prüfen."
                if is_german else
                f"Receipt plate {receipt_plate}: No registration is stored "
                f"for the selected vehicle. Please verify the assignment."
            )
        else:
            check_text = (
                "Kein Kontrollschild auf dem Beleg erkannt. Bitte Fahrzeugzuordnung prüfen."
                if is_german else
                "No registration plate found on receipt. Please verify the selected vehicle."
            ) if self._expense_recognition_status else ""
        if receipt_plate and self._expense_receipt_model:
            check_text += (
                f" | Beleg-Fahrzeug: {self._expense_receipt_model}"
                if is_german else
                f" | Receipt vehicle: {self._expense_receipt_model}"
            )
        return self.async_show_form(
            step_id="expense_form",
            data_schema=vol.Schema(schema),
            errors=errors,
            description_placeholders={"vehicle_check": check_text},
        )

    async def async_step_vehicle_data_management(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage vehicle master data and vehicle documents."""
        return self.async_show_menu(step_id="vehicle_data_management", menu_options=["vehicle_registration_upload", "vehicle_registration_manual", "vehicle_warranty_management", "vehicle_document_view", "vehicle_document_add", "vehicle_document_delete", "init"], description_placeholders={"vehicle_name": self._context_vehicle_name()})

    async def async_step_vehicle_warranty_management(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage warranty periods and warranty documents."""
        return self.async_show_menu(
            step_id="vehicle_warranty_management",
            menu_options=["vehicle_warranty_edit", "vehicle_warranty_document_view", "vehicle_warranty_document_add", "vehicle_data_management"],
            description_placeholders={"vehicle_name": self._context_vehicle_name()},
        )

    async def async_step_vehicle_warranty_edit(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Edit vehicle warranty limits."""
        vid = self._ensure_vehicle_context_id()
        docs = FordTriplogVehicleDocumentStorage(self.hass)
        details = await docs.async_get_details(vid) or {}
        first_registration = str(details.get("first_registration") or "").strip()
        store = FordTriplogVehicleWarrantyStorage(self.hass)
        current = await store.async_get(vid)
        if user_input is not None:
            await store.async_save_all(vid, dict(user_input))
            return await self.async_step_vehicle_warranty_management()
        def val(kind: str, field: str) -> str:
            v = (current.get(kind) or {}).get(field)
            return "" if v is None else str(v)
        ui_text = await self._async_get_ui_translations()
        ends = []
        labels = (("vehicle", ui_text["warranty_vehicle"]),)
        for kind, label in labels:
            end = warranty_end_date(first_registration, (current.get(kind) or {}).get("duration_years"))
            if end:
                ends.append(f"{label}: {end}")
        end_text = " · ".join(ends) if ends else ui_text["warranty_end_pending"]
        schema = vol.Schema({
            vol.Optional("vehicle_years", default=val("vehicle", "duration_years")): selector.TextSelector(),
            vol.Optional("vehicle_km", default=val("vehicle", "mileage_limit_km")): selector.TextSelector(),
        })
        return self.async_show_form(step_id="vehicle_warranty_edit", data_schema=schema, description_placeholders={"first_registration": first_registration or ui_text["value_not_stored"], "end_dates": end_text})

    async def async_step_vehicle_warranty_document_add(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Add a warranty document to the shared vehicle document store."""
        errors = {}; vid = self._ensure_vehicle_context_id()
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass, user_input["vehicle_file"]) as uploaded_path:
                    docs = FordTriplogVehicleDocumentStorage(self.hass); doc = await docs.async_import(uploaded_path, original_name=uploaded_path.name)
                await docs.async_attach(vid, doc["filename"], doc["original_filename"], doc["media_type"], str(user_input["document_type"]), str(user_input.get("note") or "").strip() or None)
                return await self.async_step_vehicle_warranty_management()
            except (ValueError, HomeAssistantError, OSError):
                _LOGGER.exception("Unable to attach warranty document"); errors["base"] = "vehicle_document_import_failed"
        ui_text = (await self._async_get_ui_translations())
        types = [selector.SelectOptionDict(value="warranty_proof", label=ui_text["doc_warranty_proof"]), selector.SelectOptionDict(value="warranty_terms", label=ui_text["doc_warranty_terms"])]
        return self.async_show_form(step_id="vehicle_warranty_document_add", data_schema=vol.Schema({vol.Required("vehicle_file"): selector.FileSelector(selector.FileSelectorConfig(accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp")), vol.Required("document_type", default="warranty_proof"): selector.SelectSelector(selector.SelectSelectorConfig(options=types)), vol.Optional("note"): selector.TextSelector()}), errors=errors)

    async def async_step_vehicle_warranty_document_view(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """View warranty documents already stored for the vehicle."""
        docs = FordTriplogVehicleDocumentStorage(self.hass); vid = self._ensure_vehicle_context_id()
        items = [x for x in await docs.async_list(vid) if x.get("document_type") in ("warranty_proof", "warranty_terms")]
        if not items:
            return await self.async_step_vehicle_warranty_management()
        if user_input is not None:
            path = f"/api/sunrise_ford_triplog/vehicle/{vid}/documents/{user_input['document_ref']}"; signed = async_sign_path(self.hass, path, timedelta(minutes=10), use_content_user=True)
            try: url = f"{get_url(self.hass,allow_internal=True,allow_external=True,allow_cloud=True,allow_ip=True,prefer_external=True).rstrip('/')}{signed}"
            except NoURLAvailableError: url = signed
            self._selected_vehicle_document_url = url
            return await self.async_step_vehicle_document_open()
        ui_text = (await self._async_get_ui_translations())
        opts = [selector.SelectOptionDict(value=str(x["document_id"]), label=f"{ui_text['doc_warranty_proof'] if x['document_type'] == 'warranty_proof' else ui_text['doc_warranty_terms']} · {x['original_filename']}") for x in items]
        return self.async_show_form(step_id="vehicle_warranty_document_view", data_schema=vol.Schema({vol.Required("document_ref"): selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))

    async def async_step_vehicle_registration_upload(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Upload vehicle registration and prefill master data."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass, user_input["vehicle_file"]) as uploaded_path:
                    docs=FordTriplogVehicleDocumentStorage(self.hass)
                    document=await docs.async_import(uploaded_path, original_name=uploaded_path.name)
                self._vehicle_registration_document={"registration_document_filename":document["filename"],"registration_document_original_name":document["original_filename"]}
                text=""; is_pdf=str(document["media_type"]).lower()=="application/pdf"
                if is_pdf:
                    text=await self.hass.async_add_executor_job(extract_pdf_text,document["content"])
                if not text.strip() and bool(self._options.get(CONF_OCR_ENABLED,False)):
                    content=document["content"]; name=document["original_filename"]; media=document["media_type"]
                    if is_pdf:
                        content=await self.hass.async_add_executor_job(render_vehicle_registration_png,document["content"],0); name=f"{Path(name).stem}_page1.png"; media="image/png"
                    if content:
                        ocr=await self._get_ocr_client().async_analyze(filename=name,media_type=media,content=content); text=str(ocr.get("raw_text") or "")
                    _LOGGER.info("Vehicle registration OCR completed: document=%s chars=%s", document["original_filename"], len(text.strip()))
                runtime_data = self._get_context_runtime_data()
                vehicle_data = runtime_data.get("vehicle") or {}
                vehicle_config = self._get_context_config()
                expected_vin = str(vehicle_data.get("vin") or vehicle_config.get("vin") or vehicle_config.get("vehicle_vin") or "").strip() or None
                self._vehicle_registration_prefill=extract_vehicle_registration_fields(text, expected_vin=expected_vin)
                _LOGGER.info("Vehicle registration fields recognized: document=%s fields=%s", document["original_filename"], sorted(self._vehicle_registration_prefill))
                existing_details = await docs.async_get_details(self._ensure_vehicle_context_id()) or {}
                tracked_fields = ("vin", "registration_number", "make", "model", "first_registration", "type_approval", "power_kw", "empty_weight_kg", "gross_weight_kg")
                field_sources = {
                    field: ("document" if field in self._vehicle_registration_prefill else "existing_db" if existing_details.get(field) not in (None, "") else "empty")
                    for field in tracked_fields
                }
                _LOGGER.info("Vehicle registration field sources: document=%s sources=%s", document["original_filename"], field_sources)
                return await self.async_step_vehicle_registration_manual()
            except ValueError as err:
                # Home Assistant removes the temporary upload file after the
                # upload context has been consumed. The frontend can submit the
                # same upload id again while moving to the review form. If the
                # registration document was already persisted, continue with
                # that copy instead of failing the flow. This mirrors the
                # proven financing-document upload behaviour.
                if str(err) == "File does not exist" and self._vehicle_registration_document:
                    _LOGGER.debug(
                        "Vehicle registration upload temp file already consumed; using stored document %s",
                        self._vehicle_registration_document.get("registration_document_filename"),
                    )
                    return await self.async_step_vehicle_registration_manual()
                _LOGGER.exception("Unable to import vehicle registration document")
                errors["base"] = "vehicle_document_import_failed"
            except (HomeAssistantError, OSError):
                _LOGGER.exception("Unable to import vehicle registration document")
                errors["base"] = "vehicle_document_import_failed"
            except (
                FordTriplogOCRAuthenticationError,
                FordTriplogOCRConnectionError,
                FordTriplogOCRResponseError,
                ImportError,
                RuntimeError,
            ):
                # The document has already been imported persistently. OCR is
                # only a convenience, so recognition errors must not discard
                # the vehicle document or block manual data entry.
                _LOGGER.exception(
                    "Vehicle registration recognition failed; continuing with manual review"
                )
                return await self.async_step_vehicle_registration_manual()
        return self.async_show_form(step_id="vehicle_registration_upload",data_schema=vol.Schema({vol.Required("vehicle_file"):selector.FileSelector(selector.FileSelectorConfig(accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"))}),errors=errors)

    async def async_step_vehicle_registration_manual(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Review/edit vehicle master data."""
        docs=FordTriplogVehicleDocumentStorage(self.hass); vehicle_id=self._ensure_vehicle_context_id(); existing=await docs.async_get_details(vehicle_id) or {}
        pre={**existing,**self._vehicle_registration_prefill}
        errors: dict[str, str] = {}
        if user_input is not None:
            pre.update(user_input)
            data = dict(user_input)
            raw_registration = str(data.get("first_registration") or "").strip()
            if raw_registration:
                try:
                    data["first_registration"] = normalize_user_date(raw_registration)
                except ValueError:
                    errors["first_registration"] = "cost_invalid_date"
            if not errors:
                data.update(self._vehicle_registration_document or {k:existing.get(k) for k in ("registration_document_filename","registration_document_original_name")})
                await docs.async_save_details(vehicle_id,data); self._vehicle_registration_prefill={}; self._vehicle_registration_document={}
                return await self.async_step_vehicle_data_management()
        def d(k): return "" if pre.get(k) is None else str(pre.get(k))
        schema=vol.Schema({vol.Optional("vin",default=d("vin")):selector.TextSelector(),vol.Optional("registration_number",default=d("registration_number")):selector.TextSelector(),vol.Optional("make",default=d("make")):selector.TextSelector(),vol.Optional("model",default=d("model")):selector.TextSelector(),vol.Optional("first_registration",default=d("first_registration")):selector.TextSelector(),vol.Optional("type_approval",default=d("type_approval")):selector.TextSelector(),vol.Optional("power_kw",default=d("power_kw")):selector.TextSelector(),vol.Optional("empty_weight_kg",default=d("empty_weight_kg")):selector.TextSelector(),vol.Optional("gross_weight_kg",default=d("gross_weight_kg")):selector.TextSelector()})
        return self.async_show_form(step_id="vehicle_registration_manual",data_schema=schema,errors=errors)

    async def async_step_vehicle_document_add(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors={}; vehicle_id=self._ensure_vehicle_context_id()
        if user_input is not None:
            try:
                with process_uploaded_file(self.hass,user_input["vehicle_file"]) as uploaded_path:
                    docs=FordTriplogVehicleDocumentStorage(self.hass); doc=await docs.async_import(uploaded_path,original_name=uploaded_path.name)
                await docs.async_attach(vehicle_id,doc["filename"],doc["original_filename"],doc["media_type"],str(user_input["document_type"]),str(user_input.get("note") or "").strip() or None)
                return await self.async_step_vehicle_data_management()
            except (ValueError,HomeAssistantError,OSError): errors["base"]="vehicle_document_import_failed"
        ui_text=(await self._async_get_ui_translations())
        types=[selector.SelectOptionDict(value="ivi",label="IVI"),selector.SelectOptionDict(value="coc",label="CoC"),selector.SelectOptionDict(value="warranty_proof",label=ui_text["doc_warranty_proof"]),selector.SelectOptionDict(value="warranty_terms",label=ui_text["doc_warranty_terms"]),selector.SelectOptionDict(value="service",label=ui_text["doc_service"]),selector.SelectOptionDict(value="other",label=ui_text["doc_other"])]
        return self.async_show_form(step_id="vehicle_document_add",data_schema=vol.Schema({vol.Required("vehicle_file"):selector.FileSelector(selector.FileSelectorConfig(accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp")),vol.Required("document_type",default="other"):selector.SelectSelector(selector.SelectSelectorConfig(options=types)),vol.Optional("note"):selector.TextSelector()}),errors=errors)

    async def async_step_vehicle_document_view(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        docs=FordTriplogVehicleDocumentStorage(self.hass); vid=self._ensure_vehicle_context_id(); details=await docs.async_get_details(vid) or {}; items=await docs.async_list(vid); options=[]
        ui_text=(await self._async_get_ui_translations())
        doc_labels={"ivi":"IVI","coc":"CoC","warranty_proof":ui_text["doc_warranty_proof"],"warranty_terms":ui_text["doc_warranty_terms"],"service":ui_text["doc_service"],"other":ui_text["doc_other"],"insurance_policy":ui_text["insurance_doc_policy"],"insurance_invoice":ui_text["insurance_doc_invoice"],"insurance_other":ui_text["insurance_doc_other"]}
        if details.get("registration_document_filename"): options.append(selector.SelectOptionDict(value="registration",label=f"{ui_text['doc_registration']} · {details.get('registration_document_original_name') or details.get('registration_document_filename')}"))
        options.extend(selector.SelectOptionDict(value=str(x["document_id"]),label=f"{doc_labels.get(x['document_type'], x['document_type'])} · {x['original_filename']}"+(f" · {x['note']}" if x.get('note') else "")) for x in items)
        if not options:return await self.async_step_vehicle_data_management()
        if user_input is not None:
            path=f"/api/sunrise_ford_triplog/vehicle/{vid}/documents/{user_input['document_ref']}"; signed=async_sign_path(self.hass,path,timedelta(minutes=10),use_content_user=True)
            try:self._selected_vehicle_document_url=f"{get_url(self.hass,allow_internal=True,allow_external=True,allow_cloud=True,allow_ip=True,prefer_external=True).rstrip('/')}{signed}"
            except NoURLAvailableError:self._selected_vehicle_document_url=signed
            return await self.async_step_vehicle_document_open()
        return self.async_show_form(step_id="vehicle_document_view",data_schema=vol.Schema({vol.Required("document_ref"):selector.SelectSelector(selector.SelectSelectorConfig(options=options))}))

    async def async_step_vehicle_document_open(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Open a vehicle document using a registered external flow step."""
        if not self._selected_vehicle_document_url:
            return await self.async_step_vehicle_data_management()
        return self.async_external_step(
            step_id="vehicle_document_open",
            url=self._selected_vehicle_document_url,
        )

    async def async_step_vehicle_document_delete(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        docs=FordTriplogVehicleDocumentStorage(self.hass); vid=self._ensure_vehicle_context_id(); items=await docs.async_list(vid)
        if not items:return await self.async_step_vehicle_data_management()
        if user_input is not None:
            await docs.async_delete(vid,int(user_input["document_id"])); return await self.async_step_vehicle_data_management()
        opts=[selector.SelectOptionDict(value=str(x["document_id"]),label=f"{x['original_filename']} · {x['document_type']}") for x in items]
        return self.async_show_form(step_id="vehicle_document_delete",data_schema=vol.Schema({vol.Required("document_id"):selector.SelectSelector(selector.SelectSelectorConfig(options=opts))}))

    def _currency_store(self) -> Store:
        """Return the shared settings store for all Triplog vehicles."""
        domain_data = self.hass.data.setdefault(DOMAIN, {})
        store = domain_data.get("currency_store")
        if store is None:
            store = domain_data["currency_store"] = Store(
                self.hass, 1, f"{DOMAIN}.currency"
            )
        return store

    async def _async_default_currency(self) -> str:
        settings = await self._currency_store().async_load() or {}
        currency = settings.get(CONF_DEFAULT_CURRENCY) or self.hass.config.currency
        return currency if is_currency_code(currency) else "CHF"

    @staticmethod
    def _currency_selector(current: str) -> selector.SelectSelector:
        return selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=sorted(set(EUROPEAN_CURRENCIES) | {current})
            )
        )

    async def async_step_general_settings(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Manage general integration settings."""

        context_entry = self._get_context_config_entry()
        context_config = self._get_context_config()

        default_currency = await self._async_default_currency()
        if user_input is not None:
            user_input = dict(user_input)
            currency = user_input.pop(CONF_DEFAULT_CURRENCY, default_currency)
            if is_currency_code(currency):
                await self._currency_store().async_save({CONF_DEFAULT_CURRENCY: currency})
            updated_options = dict(context_entry.options)
            updated_options.update(user_input)

            self.hass.config_entries.async_update_entry(
                context_entry,
                options=updated_options,
            )
            return await self.async_step_settings()

        return self.async_show_form(
            step_id="general_settings",
            data_schema=self.add_suggested_values_to_schema(
                self._build_options_schema().extend(
                    {vol.Required(CONF_DEFAULT_CURRENCY, default=default_currency):
                     self._currency_selector(default_currency)}
                ),
                context_config,
            ),
        )


    async def async_step_user_places(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Show user-defined place navigation."""

        return self.async_show_menu(
            step_id="user_places",
            menu_options=[
                "user_place_new",
                "user_place_selection",
                "init",
            ],
        )

    async def async_step_user_place_new(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Create a new user-defined place."""

        self._selected_user_place = None
        return await self.async_step_user_place_edit(user_input)

    async def async_step_user_place_selection(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Select a user-defined place."""

        errors: dict[str, str] = {}
        try:
            places = await self._get_user_place_storage().async_load()
        except (HomeAssistantError, OSError, ValueError):
            places = []
            errors["base"] = "user_place_load_failed"

        if user_input is not None:
            selection = str(user_input.get(CONF_USER_PLACE_SELECTION) or "")
            if selection == USER_PLACE_BACK:
                return await self.async_step_user_places()
            selected = next(
                (place for place in places if place.get("place_id") == selection),
                None,
            )
            if selected is None:
                errors["base"] = "user_place_not_found"
            else:
                self._selected_user_place = selected
                return await self.async_step_user_place_edit()

        options = [
            selector.SelectOptionDict(
                value=USER_PLACE_BACK,
                label=await self._selection_back_label(),
            )
        ]
        options.extend(
            selector.SelectOptionDict(
                value=str(place.get("place_id") or ""),
                label=(
                    f"{place.get('name', '—')} · "
                    f"{place.get('category') or '—'} · "
                    f"{place.get('radius_m', DEFAULT_USER_PLACE_RADIUS_M)} m"
                ),
            )
            for place in sorted(
                places,
                key=lambda item: str(item.get("name") or "").casefold(),
            )
        )

        return self.async_show_form(
            step_id="user_place_selection",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_USER_PLACE_SELECTION,
                        default=options[0]["value"],
                    ): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=options,
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
            errors=errors,
            description_placeholders={"place_count": str(len(places))},
        )

    async def async_step_user_place_edit(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Create or edit one user-defined place."""

        errors: dict[str, str] = {}
        existing = dict(self._selected_user_place or {})

        if user_input is not None:
            action = str(user_input.get(CONF_USER_PLACE_ACTION) or USER_PLACE_ACTION_SAVE)
            if action == USER_PLACE_ACTION_BACK:
                return await (
                    self.async_step_user_place_selection()
                    if existing
                    else self.async_step_user_places()
                )
            if action == USER_PLACE_ACTION_DELETE and existing:
                try:
                    await self._get_user_place_storage().async_delete(
                        str(existing.get("place_id") or "")
                    )
                except (HomeAssistantError, OSError, ValueError):
                    errors["base"] = "user_place_delete_failed"
                else:
                    self._selected_user_place = None
                    return await self.async_step_user_place_selection()
            elif action == USER_PLACE_ACTION_SAVE:
                changes = {
                    "name": user_input.get(CONF_USER_PLACE_NAME),
                    "category": user_input.get(CONF_USER_PLACE_CATEGORY, ""),
                    "description": user_input.get(CONF_USER_PLACE_DESCRIPTION, ""),
                    "latitude": user_input.get(CONF_USER_PLACE_LATITUDE),
                    "longitude": user_input.get(CONF_USER_PLACE_LONGITUDE),
                    "radius_m": user_input.get(CONF_USER_PLACE_RADIUS),
                    "icon": user_input.get(CONF_USER_PLACE_ICON, ""),
                }
                try:
                    storage = self._get_user_place_storage()
                    if existing:
                        saved = await storage.async_update(
                            str(existing.get("place_id") or ""), changes
                        )
                    else:
                        saved = await storage.async_add(changes)
                except UserPlaceDuplicateError:
                    errors["base"] = "user_place_duplicate"
                except (HomeAssistantError, OSError, ValueError, KeyError):
                    errors["base"] = "user_place_save_failed"
                else:
                    self._selected_user_place = saved
                    return await self.async_step_user_place_selection()

        ui_text = await self._async_get_ui_translations()
        action_options = [
            selector.SelectOptionDict(value=USER_PLACE_ACTION_SAVE, label=ui_text["place_action_save"]),
        ]
        if existing:
            action_options.append(
                selector.SelectOptionDict(value=USER_PLACE_ACTION_DELETE, label=ui_text["place_action_delete"])
            )
        action_options.append(
            selector.SelectOptionDict(value=USER_PLACE_ACTION_BACK, label=ui_text["place_action_back"])
        )

        schema = vol.Schema(
            {
                vol.Required(
                    CONF_USER_PLACE_NAME,
                    default=str(existing.get("name") or ""),
                ): selector.TextSelector(),
                vol.Optional(
                    CONF_USER_PLACE_CATEGORY,
                    default=str(existing.get("category") or ""),
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=[ui_text[key] for key in USER_PLACE_CATEGORIES],
                        custom_value=True,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Optional(
                    CONF_USER_PLACE_DESCRIPTION,
                    default=str(existing.get("description") or ""),
                ): selector.TextSelector(
                    selector.TextSelectorConfig(multiline=True)
                ),
                vol.Required(
                    CONF_USER_PLACE_LATITUDE,
                    default=existing.get("latitude", 0.0),
                ): vol.Coerce(float),
                vol.Required(
                    CONF_USER_PLACE_LONGITUDE,
                    default=existing.get("longitude", 0.0),
                ): vol.Coerce(float),
                vol.Required(
                    CONF_USER_PLACE_RADIUS,
                    default=existing.get("radius_m", DEFAULT_USER_PLACE_RADIUS_M),
                ): vol.All(vol.Coerce(int), vol.Range(min=10, max=5000)),
                vol.Optional(
                    CONF_USER_PLACE_ICON,
                    default=str(existing.get("icon") or ""),
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=_user_place_icon_options(ui_text),
                        custom_value=True,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_USER_PLACE_ACTION,
                    default=USER_PLACE_ACTION_SAVE,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=action_options,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
            }
        )

        return self.async_show_form(
            step_id="user_place_edit",
            data_schema=schema,
            errors=errors,
        )

    @staticmethod
    def _format_pending_site_count(
        count: int,
        translations: dict[str, str],
    ) -> str:
        """Return translated pending-site information."""

        if count == 1:
            return translations["pending_one"]
        if count > 1:
            return translations["pending_many"].format(count=count)
        return ""

    @staticmethod
    def _format_stored_site_count(
        count: int,
        translations: dict[str, str],
    ) -> str:
        """Return translated stored-site information."""

        if count == 1:
            return translations["stored_one"]
        return translations["stored_many"].format(count=count)

    @staticmethod
    def _format_count(value: int) -> str:
        """Format an integer for readable result placeholders."""

        return f"{value:,}".replace(",", "'")

    @staticmethod
    def _format_progress_log(
        entries: list[dict[str, Any]] | Any,
        translations: dict[str, str],
    ) -> str:
        """Format structured progress entries for the options dialog."""

        if not isinstance(entries, list) or not entries:
            return translations["no_progress"]

        lines: list[str] = []

        for entry in entries:
            if not isinstance(entry, dict):
                continue

            title = str(entry.get("title") or "").strip()
            message = str(entry.get("message") or "").strip()
            level = str(entry.get("level") or "info").strip().lower()
            step = entry.get("step")
            total_steps = entry.get("total_steps")
            elapsed = entry.get("elapsed_seconds")

            prefix = {
                "success": "✓",
                "warning": "!",
                "error": "✗",
            }.get(level, "•")

            step_text = ""
            if isinstance(step, int) and isinstance(total_steps, int):
                if total_steps > 0:
                    step_text = (
                        f"{translations['step']} {step}/{total_steps}: "
                    )

            text = message or title
            if title and message and title != message:
                text = f"{title} – {message}"

            if not text:
                continue

            elapsed_text = ""
            if isinstance(elapsed, (int, float)):
                elapsed_text = f" ({float(elapsed):.1f} s)"

            lines.append(
                f"{prefix} {step_text}{text}{elapsed_text}"
            )

        return "\n".join(lines) or translations["no_progress"]


    def _build_options_schema(self) -> vol.Schema:
        """Return options schema."""

        return vol.Schema(
            {
                vol.Optional(CONF_SMART_TRIP): bool,

                vol.Optional(CONF_SMART_TRIP_TIMEOUT): int,

                vol.Optional(
                    CONF_JOURNEY_HOME_ZONE,
                    default=self._options.get(
                        CONF_JOURNEY_HOME_ZONE,
                        DEFAULT_JOURNEY_HOME_ZONE,
                    ),
                ): selector.EntitySelector(
                    selector.EntitySelectorConfig(
                        domain="zone",
                    )
                ),

                vol.Optional(
                    CONF_JOURNEY_HOME_TIMEOUT,
                    default=self._options.get(
                        CONF_JOURNEY_HOME_TIMEOUT,
                        DEFAULT_JOURNEY_HOME_TIMEOUT,
                    ),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0,
                        max=120,
                        step=1,
                        unit_of_measurement="min",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),

                vol.Optional(
                    CONF_JOURNEY_MAX_GAP_HOURS,
                    default=self._options.get(
                        CONF_JOURNEY_MAX_GAP_HOURS,
                        DEFAULT_JOURNEY_MAX_GAP_HOURS,
                    ),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=1,
                        max=72,
                        step=1,
                        unit_of_measurement="h",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
            }
        )


#
# End of configuration flow.
#
