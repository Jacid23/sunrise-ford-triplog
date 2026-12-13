"""Sunrise Ford Triplog Home Assistant sensor platform."""

from __future__ import annotations

from typing import Any

from datetime import datetime, timedelta
import copy
import math
import re
import logging
import time

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.const import (
    UnitOfLength,
    UnitOfSpeed,
    UnitOfTime,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.translation import async_get_translations
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from homeassistant.components.http.auth import async_sign_path
from .utils import (
    format_address_short,
    format_duration,
    format_datetime,
)
from .icons import (
    ICON_TRIP_COUNT,
    ICON_DISTANCE,
    ICON_DURATION,
    ICON_DRIVING_TIME,
    ICON_START,
    ICON_DESTINATION,
    ICON_START_TIME,
    ICON_END_TIME,
)

from .const import (
    NAME,
    DOMAIN,
    VERSION,
    STORAGE_DIR,
    SIGNAL_LAST_JOURNEY_UPDATED,
    SIGNAL_LAST_TRIP_UPDATED,
    SIGNAL_VEHICLE_CONTEXT_UPDATED,
    SIGNAL_VEHICLE_LIST_UPDATED,
    VEHICLE_SOURCE_HEALTH_HEALTHY,
    VEHICLE_SOURCE_HEALTH_DEGRADED,
    VEHICLE_SOURCE_HEALTH_GRACE,
    VEHICLE_SOURCE_HEALTH_UNAVAILABLE,
    VEHICLE_SOURCE_HEALTH_UNKNOWN,
)

SIGNAL_LAST_ROUTE_UPDATED = f"{DOMAIN}_last_route_updated"
from .journey_storage import FordTriplogJourneyStorage
from .route_storage import FordTriplogRouteStorage
from .route_history import async_build_route_feature_collection
from .route_quality import geometry_coordinates, has_quality
from .route_matching import choose_display_geometry
from .journey import build_pause_id
from .geo_distance import haversine_distance_m
from .vehicle_context import (
    CoordinatorVehicleRuntimeProxy,
    VehicleRuntimeProxy,
    vehicle_display_name,
    get_selected_vehicle_id,
    get_vehicle_runtime,
    is_shared_entities_owner,
)

_LOGGER = logging.getLogger(__name__)


def _local_calendar_date(value: Any) -> str | None:
    """Return a timestamp as Home Assistant local calendar date."""

    if not value:
        return None
    try:
        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    return dt_util.as_local(parsed).date().isoformat()


def _interval_seconds(start: Any, end: Any) -> int:
    """Return a non-negative duration between two timestamps."""

    if not start or not end:
        return 0
    try:
        start_dt = datetime.fromisoformat(str(start).replace("Z", "+00:00"))
        end_dt = datetime.fromisoformat(str(end).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return 0
    if start_dt.tzinfo is None:
        start_dt = start_dt.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    if end_dt.tzinfo is None:
        end_dt = end_dt.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    return max(0, int((end_dt - start_dt).total_seconds()))


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities,
) -> None:
    """Set up sensors."""

    data = hass.data[DOMAIN][entry.entry_id]

    # Shared dashboard entity ownership is independent of database vehicle ID.
    # Only the selected owner ConfigEntry creates fixed-unique-ID entities.
    try:
        vehicle_id = int(data.get("vehicle_id") or 1)
    except (TypeError, ValueError):
        vehicle_id = 1
    if not is_shared_entities_owner(hass, entry.entry_id):
        _LOGGER.debug(
            "Skipping shared Sunrise Ford Triplog sensors for non-owner entry %s (vehicle %s)",
            entry.entry_id, vehicle_id,
        )
        return

    coordinator = CoordinatorVehicleRuntimeProxy(hass, entry.entry_id)
    history = VehicleRuntimeProxy(hass, "history", entry.entry_id)
    storage = VehicleRuntimeProxy(hass, "storage", entry.entry_id)
    database = VehicleRuntimeProxy(hass, "database", entry.entry_id)
    read_backend = "sqlite"
    journey_storage = VehicleRuntimeProxy(hass, "journey_storage", entry.entry_id)
    route_storage = VehicleRuntimeProxy(hass, "route_storage", entry.entry_id)
    receipt_storage = VehicleRuntimeProxy(hass, "receipt_storage", entry.entry_id)

    translations = await async_get_translations(
        hass,
        hass.config.language,
        "common",
        {DOMAIN},
    )

    common_translations = {
        "today": translations.get(
            f"component.{DOMAIN}.common.today",
            "Today",
        ),
        "yesterday": translations.get(
            f"component.{DOMAIN}.common.yesterday",
            "Yesterday",
        ),
        "unknown": translations.get(
            f"component.{DOMAIN}.common.unknown",
            "Unknown",
        ),
        "no_gps_data": translations.get(
            f"component.{DOMAIN}.common.no_gps_data",
            "No GPS data available",
        ),
    }

    async_add_entities(
        [
            FordTriplogVehicleSourceStatusSensor(coordinator),
            FordTriplogVehicleDetailsSensor(hass),
            FordTriplogInsuranceTCOSensor(hass),
            FordTriplogRoadTaxTCOSensor(hass),
            FordTriplogFinancingTCOSensor(hass),
            FordTriplogCostOverviewTCOSensor(hass),
            FordTriplogCostHistorySensor(hass),
            FordTriplogLastJourneySensor(
                storage,
                common_translations,
            ),
            FordTriplogLastJourneyOverviewSensor(
                coordinator,
                journey_storage,
                common_translations,
            ),
            FordTriplogLastRouteSensor(
                coordinator,
                route_storage,
            ),
            FordTriplogRouteHistorySensor(
                coordinator,
                route_storage,
                entry.entry_id,
            ),
            FordTriplogJourneyHistorySensor(
                coordinator,
                journey_storage,
                common_translations,
                entry.entry_id,
                receipt_storage,
            ),

            FordTriplogLastStartAddressSensor(coordinator, history, common_translations),
            FordTriplogLastEndAddressSensor(coordinator, history, common_translations),
            FordTriplogLastStartTimeSensor(coordinator, history, common_translations),
            FordTriplogLastEndTimeSensor(coordinator, history, common_translations),
            FordTriplogLastDistanceSensor(coordinator, history, common_translations),
            FordTriplogLastAverageSpeedSensor(coordinator, history, common_translations),
            FordTriplogLastDurationFormattedSensor(coordinator, history, common_translations),
            FordTriplogLastDurationSensor(coordinator, history, common_translations),
            FordTriplogDrivingMonthlyStatisticsSensor(
                coordinator, history, journey_storage, common_translations
            ),

            FordTriplogTopTripSensor(
                coordinator,
                history,
                database,
                read_backend,
                common_translations,
            ),
            FordTriplogTopJourneySensor(
                journey_storage,
                database,
                read_backend,
                common_translations,
            ),
            FordTriplogTopDaySensor(
                journey_storage,
                route_storage,
                database,
                read_backend,
                common_translations,
            ),
            FordTriplogTopLocationsSensor(
                coordinator,
                history,
                database,
                read_backend,
                common_translations,
            ),
            FordTriplogTopRoutesSensor(
                coordinator,
                history,
                database,
                read_backend,
                common_translations,
            ),
            FordTriplogDistanceSensor(coordinator, history, common_translations),
            FordTriplogDurationFormattedSensor(coordinator, history, common_translations),
            FordTriplogDurationSensor(coordinator, history, common_translations),
            FordTriplogTripCountSensor(
                coordinator,
                history,
                common_translations,
                read_backend,
            ),
            FordTriplogAverageTripDistanceSensor(coordinator, history, common_translations),
            FordTriplogAverageTripDurationSensor(coordinator, history, common_translations),
        ]


    )


def _tco_currency(value: Any, fallback: str = "CHF") -> str:
    """Normalize a stored three-letter TCO currency code."""
    code = str(value or fallback).strip().upper()
    return code if len(code) == 3 and code.isalpha() else fallback


def _tco_month_unit(currency: str) -> str:
    return f"{currency}/month"


class FordTriplogInsuranceTCOSensor(SensorEntity):
    """Monthly insurance TCO for the currently selected vehicle."""

    _attr_has_entity_name = True
    _attr_translation_key = "insurance_tco"
    # Keep the original dev31 unique ID so HA reuses the existing registry row.
    _attr_unique_id = "ford_triplog_vehicle_insurance"
    _attr_icon = "mdi:shield-car"
    _attr_native_unit_of_measurement = None
    _attr_should_poll = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass_ref = hass
        self._value: float | None = None
        self._attrs: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._context_changed
        ))
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._context_changed
        ))
        await self.async_update()

    @callback
    def _context_changed(self, *args: Any) -> None:
        self.hass.async_create_task(self._refresh())

    async def _refresh(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    async def async_update(self) -> None:
        from pathlib import Path
        from .vehicle_insurance import FordTriplogVehicleInsuranceStorage

        vehicle_id = get_selected_vehicle_id(self.hass, fallback=1)
        if vehicle_id is None:
            self._value, self._attrs = None, {}
            self._attr_native_unit_of_measurement = None
            return

        store = FordTriplogVehicleInsuranceStorage(
            self.hass, Path(self.hass.config.path(".storage", STORAGE_DIR)), vehicle_id
        )
        rows = await store.async_load()
        today = dt_util.now().date().isoformat()
        active = [r for r in rows if str(r.get("valid_from") or "") <= today <= str(r.get("valid_to") or "")]
        if not active:
            self._value = None
            self._attr_native_unit_of_measurement = None
            self._attrs = {"vehicle_id": vehicle_id, "status": "no_active_policy"}
            return

        policy = max(active, key=lambda r: (str(r.get("valid_from") or ""), int(r.get("insurance_id") or 0)))
        try:
            annual = float(policy.get("period_premium") or 0)
        except (TypeError, ValueError):
            annual = 0.0
        self._value = round(annual / 12.0, 2)
        self._attr_native_unit_of_measurement = _tco_month_unit(_tco_currency(policy.get("currency")))
        self._attrs = {
            "vehicle_id": vehicle_id,
            "annual_premium": round(annual, 2),
            "currency": _tco_currency(policy.get("currency")),
            "provider": policy.get("provider"),
            "policy_number": policy.get("policy_number"),
            "valid_from": policy.get("valid_from"),
            "valid_to": policy.get("valid_to"),
            "payment_frequency": policy.get("payment_frequency"),
            "payment_amount": policy.get("payment_amount"),
            "first_payment_date": policy.get("first_payment_date"),
            "notes": policy.get("notes"),
        }

        # Insurance documents are stored vehicle-wide and typed as insurance_*.
        # Expose authenticated, short-lived viewer links for dashboard use.
        from .vehicle_document import FordTriplogVehicleDocumentStorage
        docs_store = FordTriplogVehicleDocumentStorage(self.hass)
        source_documents = await docs_store.async_list(vehicle_id)
        deduplicated: dict[tuple[str, str], dict[str, Any]] = {}
        for doc in source_documents:
            dtype = str(doc.get("document_type") or "")
            if not dtype.startswith("insurance_"):
                continue
            name = str(doc.get("original_filename") or doc.get("filename") or "")
            # async_list() is oldest -> newest, so later duplicates replace
            # earlier rows and the dashboard gets the newest valid document id.
            deduplicated[(dtype.casefold(), name.casefold())] = doc
        documents = []
        for doc in deduplicated.values():
            dtype = str(doc.get("document_type") or "")
            path = f"/api/sunrise_ford_triplog/vehicle/{vehicle_id}/documents/{doc.get('document_id')}"
            documents.append({
                "document_id": doc.get("document_id"),
                "name": doc.get("original_filename") or doc.get("filename"),
                "type": dtype,
                "url": async_sign_path(self.hass, path, timedelta(minutes=30), use_content_user=True),
            })
        self._attrs["documents"] = documents

    @property
    def native_value(self):
        return self._value

    @property
    def extra_state_attributes(self):
        return self._attrs

    @property
    def available(self) -> bool:
        return self._value is not None

    @property
    def device_info(self):
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogRoadTaxTCOSensor(SensorEntity):
    """Monthly road-tax TCO for the currently selected vehicle."""

    _attr_has_entity_name = True
    _attr_translation_key = "road_tax_tco"
    _attr_unique_id = "ford_triplog_vehicle_road_tax"
    _attr_icon = "mdi:car-cog"
    _attr_native_unit_of_measurement = None
    _attr_should_poll = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass_ref = hass
        self._value: float | None = None
        self._attrs: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._context_changed
        ))
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._context_changed
        ))
        await self.async_update()

    @callback
    def _context_changed(self, *args: Any) -> None:
        self.hass.async_create_task(self._refresh())

    async def _refresh(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    async def async_update(self) -> None:
        from pathlib import Path
        from .vehicle_tax import FordTriplogVehicleTaxStorage

        vehicle_id = get_selected_vehicle_id(self.hass, fallback=1)
        if vehicle_id is None:
            self._value, self._attrs = None, {}
            self._attr_native_unit_of_measurement = None
            return
        store = FordTriplogVehicleTaxStorage(
            self.hass, Path(self.hass.config.path(".storage", STORAGE_DIR)), vehicle_id
        )
        rows = await store.async_load()
        today = dt_util.now().date().isoformat()
        active = [r for r in rows if str(r.get("valid_from") or "") <= today <= str(r.get("valid_to") or "")]
        if not active:
            self._value = None
            self._attr_native_unit_of_measurement = None
            self._attrs = {"vehicle_id": vehicle_id, "status": "no_active_tax"}
            return
        tax = max(active, key=lambda r: (str(r.get("valid_from") or ""), int(r.get("tax_id") or 0)))
        try:
            annual = float(tax.get("annual_tax") or 0)
        except (TypeError, ValueError):
            annual = 0.0
        self._value = round(annual / 12.0, 2)
        self._attr_native_unit_of_measurement = _tco_month_unit(_tco_currency(tax.get("currency")))
        self._attrs = {
            "vehicle_id": vehicle_id,
            "annual_tax": round(annual, 2),
            "currency": _tco_currency(tax.get("currency")),
            "authority": tax.get("authority"),
            "valid_from": tax.get("valid_from"),
            "valid_to": tax.get("valid_to"),
            "notes": tax.get("notes"),
        }

        # Expose road-tax documents when present in the vehicle document store.
        # The current UI does not require a tax document, so an empty list is a
        # valid and useful dashboard contract.
        from .vehicle_document import FordTriplogVehicleDocumentStorage
        docs_store = FordTriplogVehicleDocumentStorage(self.hass)
        documents = []
        seen_documents: set[tuple[str, str]] = set()
        for doc in await docs_store.async_list(vehicle_id):
            dtype = str(doc.get("document_type") or "")
            if not (dtype.startswith("tax_") or dtype.startswith("road_tax_")):
                continue
            name = str(doc.get("original_filename") or doc.get("filename") or "")
            key = (dtype.casefold(), name.casefold())
            if key in seen_documents:
                continue
            seen_documents.add(key)
            path = f"/api/sunrise_ford_triplog/vehicle/{vehicle_id}/documents/{doc.get('document_id')}"
            documents.append({
                "document_id": doc.get("document_id"),
                "name": doc.get("original_filename") or doc.get("filename"),
                "type": dtype,
                "url": async_sign_path(self.hass, path, timedelta(minutes=30), use_content_user=True),
            })
        self._attrs["documents"] = documents

    @property
    def native_value(self):
        return self._value

    @property
    def extra_state_attributes(self):
        return self._attrs

    @property
    def available(self) -> bool:
        return self._value is not None

    @property
    def device_info(self):
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }



class FordTriplogFinancingTCOSensor(SensorEntity):
    """Smoothed monthly financing TCO for the selected vehicle."""
    _attr_has_entity_name = True
    _attr_translation_key = "financing_tco"
    _attr_unique_id = "ford_triplog_financing_tco"
    _attr_icon = "mdi:cash-sync"
    _attr_native_unit_of_measurement = None
    _attr_should_poll = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._value = None; self._attrs = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._changed))
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._changed))
        await self.async_update()

    @callback
    def _changed(self, *_args): self.hass.async_create_task(self._refresh())
    async def _refresh(self): await self.async_update(); self.async_write_ha_state()

    async def async_update(self) -> None:
        from pathlib import Path
        from .vehicle_financing import FordTriplogVehicleFinancingStorage, leasing_tco_for_month
        vid=get_selected_vehicle_id(self.hass, fallback=1)
        if vid is None:
            self._value=None; self._attrs={}
            self._attr_native_unit_of_measurement=None
            return
        rows=await FordTriplogVehicleFinancingStorage(self.hass, Path(self.hass.config.path('.storage', STORAGE_DIR)), vid).async_load()
        now=dt_util.now(); total=0.0; active=[]; currencies=set()
        for row in rows:
            try: value=leasing_tco_for_month(row, now.year, now.month)
            except (ValueError, TypeError, KeyError): value=0.0
            if value:
                currencies.add(_tco_currency(row.get("currency")))
                total += value
                financing_id = row.get('financing_id')
                contract = {
                    'financing_id': financing_id,
                    'provider': row.get('provider'),
                    'type': row.get('financing_type'),
                    'monthly_tco': round(value, 2),
                    'currency': _tco_currency(row.get('currency')),
                    'start_date': row.get('start_date'),
                    'end_date': row.get('end_date'),
                    'term_months': row.get('term_months'),
                    'first_payment': row.get('first_payment'),
                    'regular_payment': row.get('regular_payment'),
                    'residual_value': row.get('residual_value'),
                    'documents': [],
                }
                if financing_id is not None:
                    from .financing_document import FordTriplogFinancingDocumentStorage
                    doc_store = FordTriplogFinancingDocumentStorage(self.hass)
                    if row.get('document_filename'):
                        path = f"/api/sunrise_ford_triplog/financing/{int(financing_id)}/documents/main"
                        contract['documents'].append({
                            'document_id': 'main',
                            'name': row.get('document_original_name') or 'Contract',
                            'type': 'contract',
                            'url': async_sign_path(self.hass, path, timedelta(minutes=30), use_content_user=True),
                        })
                    for doc in await doc_store.async_list_for_financing(int(financing_id)):
                        path = f"/api/sunrise_ford_triplog/financing/{int(financing_id)}/documents/{doc.get('document_id')}"
                        contract['documents'].append({
                            'document_id': doc.get('document_id'),
                            'name': doc.get('original_filename') or doc.get('filename'),
                            'type': 'attachment',
                            'url': async_sign_path(self.hass, path, timedelta(minutes=30), use_content_user=True),
                        })
                active.append(contract)
        currency = next(iter(currencies)) if len(currencies) == 1 else None
        self._value=round(total,2) if active and currency else None
        self._attr_native_unit_of_measurement = _tco_month_unit(currency) if currency else None
        self._attrs={'vehicle_id':vid,'month':now.strftime('%Y-%m'),'currency':currency,
                     'contracts':active, 'mixed_currencies': sorted(currencies) if len(currencies)>1 else []}
    @property
    def native_value(self): return self._value
    @property
    def extra_state_attributes(self): return self._attrs
    @property
    def available(self): return self._value is not None
    @property
    def device_info(self): return {'identifiers':{(DOMAIN, DOMAIN)},'name':NAME,'manufacturer':'Ford','model':'Triplog','sw_version':VERSION}


class FordTriplogCostHistorySensor(SensorEntity):
    """Individual vehicle expenses, newest first, including receipt links."""

    _attr_has_entity_name = True
    _attr_translation_key = "cost_history"
    _attr_unique_id = "ford_triplog_cost_history"
    _attr_icon = "mdi:receipt-text-clock"
    _attr_should_poll = True
    _unrecorded_attributes = frozenset({"entries"})

    def __init__(self, hass: HomeAssistant) -> None:
        self._value = 0
        self._attrs: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._changed))
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._changed))
        await self.async_update()

    @callback
    def _changed(self, *_args: Any) -> None:
        self.hass.async_create_task(self._refresh())

    async def _refresh(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    async def async_update(self) -> None:
        from pathlib import Path
        from .vehicle_expense import FordTriplogVehicleExpenseStorage
        from .vehicle_document import FordTriplogVehicleDocumentStorage

        vid = get_selected_vehicle_id(self.hass, fallback=1)
        if vid is None:
            self._value = 0
            self._attrs = {}
            return

        store = FordTriplogVehicleExpenseStorage(
            self.hass, Path(self.hass.config.path('.storage', STORAGE_DIR)), vid
        )
        rows = await store.async_load()
        docs_store = FordTriplogVehicleDocumentStorage(self.hass)
        all_docs = await docs_store.async_list(vid)
        docs_by_expense: dict[int, list[dict[str, Any]]] = {}
        for doc in all_docs:
            dtype = str(doc.get('document_type') or '')
            if not dtype.startswith('expense_'):
                continue
            try:
                expense_id = int(dtype.split('_', 1)[1])
            except (ValueError, IndexError):
                continue
            path = f"/api/sunrise_ford_triplog/vehicle/{vid}/documents/{doc.get('document_id')}"
            docs_by_expense.setdefault(expense_id, []).append({
                'document_id': doc.get('document_id'),
                'name': doc.get('original_filename') or doc.get('filename'),
                'url': async_sign_path(self.hass, path, timedelta(minutes=30), use_content_user=True),
            })

        entries = []
        for row in rows:
            expense_id = int(row.get('expense_id') or 0)
            sort_date = (
                row.get('expense_date')
                or row.get('valid_from')
                or (f"{int(row['expense_year']):04d}-01-01" if row.get('expense_year') else '')
            )
            entries.append({
                'expense_id': expense_id,
                'date': row.get('expense_date'),
                'year': row.get('expense_year'),
                'valid_from': row.get('valid_from'),
                'valid_to': row.get('valid_to'),
                'expense_group': row.get('expense_group'),
                'category': row.get('category'),
                'description': row.get('description'),
                'amount': round(float(row.get('amount') or 0), 2),
                'currency': row.get('currency') or 'CHF',
                'provider': row.get('provider'),
                'country': row.get('country'),
                'odometer_km': row.get('odometer_km'),
                'notes': row.get('notes'),
                'documents': docs_by_expense.get(expense_id, []),
                '_sort_date': sort_date,
            })
        entries.sort(key=lambda item: (str(item.get('_sort_date') or ''), int(item.get('expense_id') or 0)), reverse=True)
        for item in entries:
            item.pop('_sort_date', None)

        self._value = len(entries)
        self._attrs = {'vehicle_id': vid, 'entries': entries}

    @property
    def native_value(self):
        return self._value

    @property
    def extra_state_attributes(self):
        return self._attrs

    @property
    def device_info(self):
        return {'identifiers': {(DOMAIN, DOMAIN)}, 'name': NAME, 'manufacturer': 'Ford', 'model': 'Triplog', 'sw_version': VERSION}


class FordTriplogCostOverviewTCOSensor(SensorEntity):
    """TCO overview backed by the canonical SQLite monthly cost view."""
    _attr_has_entity_name = True
    _attr_translation_key = "cost_overview_tco"
    _attr_unique_id = "ford_triplog_cost_overview_tco"
    _attr_icon = "mdi:calculator-variant"
    _attr_native_unit_of_measurement = None
    _attr_should_poll = True
    _unrecorded_attributes = frozenset({"monthly_breakdown", "yearly_summary"})

    def __init__(self, hass: HomeAssistant) -> None:
        self._value=None; self._attrs={}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._changed))
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._changed))
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_LAST_TRIP_UPDATED, self._changed))
        await self.async_update()

    @callback
    def _changed(self,*_args): self.hass.async_create_task(self._refresh())
    async def _refresh(self): await self.async_update(); self.async_write_ha_state()

    @staticmethod
    def _month_key_offset(now: datetime, offset: int) -> str:
        idx=now.year*12+(now.month-1)+offset
        y,m0=divmod(idx,12)
        return f"{y:04d}-{m0+1:02d}"

    async def async_update(self) -> None:
        from pathlib import Path
        from .database import FordTriplogDatabase

        vid=get_selected_vehicle_id(self.hass, fallback=1)
        if vid is None:
            self._value=None; self._attrs={}; return

        now=dt_util.now()
        database=FordTriplogDatabase(
            self.hass,
            Path(self.hass.config.path('.storage', STORAGE_DIR)),
            vehicle_id=vid,
        )
        cost_rows=await database.load_vehicle_cost_monthly(vid)
        stored_currencies = await database.load_vehicle_tco_currencies(vid)
        costs_by_month={str(row['month']):row for row in cost_rows}

        registry=er.async_get(self.hass)
        distance_monthly={}; distance_yearly={}
        driving_eid=registry.async_get_entity_id('sensor',DOMAIN,'ford_triplog_driving_monthly_statistics')
        if driving_eid:
            st=self.hass.states.get(driving_eid)
            if st:
                mb=st.attributes.get('monthly_breakdown') or {}
                ys=st.attributes.get('yearly_summary') or {}
                distance_monthly={str(k):float((v or {}).get('distance_km') or 0) for k,v in mb.items() if isinstance(v,dict)}
                distance_yearly={str(k):float((v or {}).get('distance_km') or 0) for k,v in ys.items() if isinstance(v,dict)}
                if st.attributes.get('month'):
                    distance_monthly[str(st.attributes['month'])]=float(st.attributes.get('distance_month_km') or st.state or 0)

        def serialize(row,distance):
            financing=float((row or {}).get('financing') or 0)
            insurance=float((row or {}).get('insurance') or 0)
            road_tax=float((row or {}).get('road_tax') or 0)
            maintenance=float((row or {}).get('maintenance_repairs') or 0)
            toll=float((row or {}).get('tolls_vignettes') or 0)
            other=float((row or {}).get('other_costs') or 0)
            fixed=financing+insurance+road_tax
            variable=maintenance+toll+other
            total=fixed+variable
            return {
                'financing':round(financing,2),'insurance':round(insurance,2),'road_tax':round(road_tax,2),
                'fixed_costs':round(fixed,2),'maintenance_repairs':round(maintenance,2),
                'tolls_vignettes':round(toll,2),'other_costs':round(other,2),
                'variable_costs':round(variable,2),
                'total_costs':round(total,2),'distance_km':round(distance,1),
                'fixed_cost_per_km':round(fixed/distance,4) if distance>0 else None,
                'total_cost_per_km':round(total/distance,4) if distance>0 else None,
            }

        month_keys=[self._month_key_offset(now,o) for o in range(-11,1)]
        monthly=[]
        for key in month_keys:
            monthly.append({'month':key,**serialize(costs_by_month.get(key),distance_monthly.get(key,0.0))})

        # Annual values are sums of the canonical monthly view rows. This keeps
        # current-month, 12-month and yearly TCO on exactly the same cost basis.
        by_year={}
        for row in cost_rows:
            year=str(row['year'])
            if int(year)>=now.year: continue
            bucket=by_year.setdefault(year,{'financing':0.0,'insurance':0.0,'road_tax':0.0,'maintenance_repairs':0.0,'tolls_vignettes':0.0,'other_costs':0.0})
            for key in bucket: bucket[key]+=float(row.get(key) or 0)

        years=sorted(set(by_year)|set(distance_yearly),reverse=True)
        yearly=[]
        for year in years:
            if int(year)>=now.year: continue
            yearly.append({'year':year,**serialize(by_year.get(year),distance_yearly.get(year,0.0))})

        current=monthly[-1]
        # Never label an arithmetic sum of different currencies as CHF or EUR.
        # The canonical SQL view does not perform currency conversion.
        mixed = len(stored_currencies) > 1
        currency = (next(iter(stored_currencies)) if stored_currencies else
                    _tco_currency(getattr(self.hass.config, 'currency', None))) if not mixed else None
        self._value=None if mixed else current['total_costs']
        self._attr_native_unit_of_measurement = _tco_month_unit(currency) if currency else None
        self._attrs={'vehicle_id':vid,'month':current['month'],'currency':currency,
                     'mixed_currencies': sorted(stored_currencies) if mixed else [],
                     'status': 'mixed_currencies_no_conversion' if mixed else 'ok',
                     **{k:v for k,v in current.items() if k!='month'},
                     'monthly_breakdown':monthly,'yearly_summary':yearly,
                     'cost_source':'sqlite_view:v_vehicle_cost_monthly'}

    @property
    def native_value(self): return self._value
    @property
    def extra_state_attributes(self): return self._attrs
    @property
    def device_info(self): return {'identifiers':{(DOMAIN, DOMAIN)},'name':NAME,'manufacturer':'Ford','model':'Triplog','sw_version':VERSION}


class FordTriplogVehicleDetailsSensor(SensorEntity):
    """Combined vehicle master-data and warranty sensor for the selected vehicle."""

    _attr_has_entity_name = True
    _attr_translation_key = "vehicle_details"
    _attr_unique_id = "ford_triplog_vehicle_details"
    _attr_icon = "mdi:car-info"
    _attr_should_poll = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass_ref = hass
        self._value: str | None = None
        self._attrs: dict[str, Any] = {}
        self._remove_odometer_listener = None
        self._watched_odometer_entity: str | None = None

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_CONTEXT_UPDATED, self._context_changed
        ))
        self.async_on_remove(async_dispatcher_connect(
            self.hass, SIGNAL_VEHICLE_LIST_UPDATED, self._context_changed
        ))
        self.async_on_remove(self._remove_odometer_watch)
        self._bind_odometer_watch()
        await self.async_update()

    @callback
    def _remove_odometer_watch(self) -> None:
        if self._remove_odometer_listener is not None:
            self._remove_odometer_listener()
            self._remove_odometer_listener = None
        self._watched_odometer_entity = None

    @callback
    def _bind_odometer_watch(self) -> None:
        vehicle_id = get_selected_vehicle_id(self.hass, fallback=1)
        resolved = get_vehicle_runtime(self.hass, vehicle_id) if vehicle_id is not None else None
        runtime = resolved[1] if resolved else {}
        odometer_entity = (runtime.get("config") or {}).get("odometer")
        odometer_entity = str(odometer_entity) if odometer_entity else None
        if odometer_entity == self._watched_odometer_entity:
            return
        self._remove_odometer_watch()
        if odometer_entity:
            self._watched_odometer_entity = odometer_entity
            self._remove_odometer_listener = async_track_state_change_event(
                self.hass, [odometer_entity], self._odometer_changed
            )

    @callback
    def _odometer_changed(self, event) -> None:
        self.hass.async_create_task(self._refresh())

    @callback
    def _context_changed(self, *args: Any) -> None:
        self._bind_odometer_watch()
        self.hass.async_create_task(self._refresh())

    async def _refresh(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    async def async_update(self) -> None:
        from .vehicle_document import FordTriplogVehicleDocumentStorage
        from .vehicle_warranty import FordTriplogVehicleWarrantyStorage, warranty_end_date, warranty_remaining_time

        vehicle_id = get_selected_vehicle_id(self.hass, fallback=1)
        if vehicle_id is None:
            self._value, self._attrs = None, {}
            return
        resolved = get_vehicle_runtime(self.hass, vehicle_id)
        runtime = resolved[1] if resolved else {}
        name = vehicle_display_name(self.hass, vehicle_id, runtime)
        details = await FordTriplogVehicleDocumentStorage(self.hass).async_get_details(vehicle_id) or {}
        warranties = await FordTriplogVehicleWarrantyStorage(self.hass).async_get(vehicle_id)

        config = runtime.get("config") or {}
        odometer_entity = config.get("odometer")
        odometer = None
        if odometer_entity:
            state = self.hass.states.get(str(odometer_entity))
            if state is not None and state.state not in ("unknown", "unavailable", ""):
                try:
                    odometer = float(str(state.state).replace("'", "").replace(" ", ""))
                except (TypeError, ValueError):
                    odometer = None
        if odometer is None:
            coordinator = runtime.get("coordinator")
            try:
                raw = (coordinator.data or {}).get("odometer") if coordinator is not None else None
                odometer = float(raw) if raw is not None else None
            except (TypeError, ValueError, AttributeError):
                odometer = None

        first_registration = details.get("first_registration")
        labels = {
            "vehicle": "Vehicle warranty",
        }
        warranty_attrs: dict[str, Any] = {}
        for kind, label in labels.items():
            row = warranties.get(kind) or {}
            years = row.get("duration_years")
            km_limit = row.get("mileage_limit_km")
            remaining_km = None
            if km_limit is not None and odometer is not None:
                remaining_km = max(0, int(round(float(km_limit) - odometer)))
            valid_until = warranty_end_date(first_registration, years)
            remaining_time = warranty_remaining_time(valid_until, dt_util.now().date())
            warranty_attrs[kind] = {
                "name": label,
                "years": years,
                "km_limit": km_limit,
                "valid_until": valid_until,
                "remaining_km": remaining_km,
                **remaining_time,
            }

        self._value = name
        self._attrs = {
            "vehicle_id": vehicle_id,
            "make": details.get("make"),
            "model": details.get("model"),
            "registration_number": details.get("registration_number"),
            "vin": details.get("vin"),
            "first_registration": first_registration,
            "type_approval": details.get("type_approval"),
            "power_kw": details.get("power_kw"),
            "empty_weight_kg": details.get("empty_weight_kg"),
            "gross_weight_kg": details.get("gross_weight_kg"),
            "odometer_km": round(odometer, 1) if odometer is not None else None,
            "odometer_entity": odometer_entity,
            "warranties": warranty_attrs,
        }

    @property
    def native_value(self):
        return self._value

    @property
    def extra_state_attributes(self):
        return self._attrs

    @property
    def available(self) -> bool:
        return self._value is not None

    @property
    def device_info(self):
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogVehicleSourceStatusSensor(SensorEntity):
    """Sensor exposing the detailed configured vehicle source health state."""

    _attr_has_entity_name = True
    _attr_translation_key = "vehicle_source_status"
    _attr_unique_id = "ford_triplog_vehicle_source_status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = [
        VEHICLE_SOURCE_HEALTH_HEALTHY,
        VEHICLE_SOURCE_HEALTH_DEGRADED,
        VEHICLE_SOURCE_HEALTH_GRACE,
        VEHICLE_SOURCE_HEALTH_UNAVAILABLE,
        VEHICLE_SOURCE_HEALTH_UNKNOWN,
    ]
    def __init__(self, coordinator) -> None:
        self.coordinator = coordinator

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            self.coordinator.async_add_listener(
                self._handle_coordinator_update
            )
        )

    @callback
    def _handle_coordinator_update(self) -> None:
        self.async_write_ha_state()

    @property
    def native_value(self) -> str:
        return self.coordinator.vehicle_source_health

    @property
    def icon(self) -> str:
        """Return an icon matching the detailed vehicle-source health state."""
        return {
            VEHICLE_SOURCE_HEALTH_HEALTHY: "mdi:car-connected",
            VEHICLE_SOURCE_HEALTH_DEGRADED: "mdi:car-wrench",
            VEHICLE_SOURCE_HEALTH_GRACE: "mdi:timer-sand",
            VEHICLE_SOURCE_HEALTH_UNAVAILABLE: "mdi:car-off",
            VEHICLE_SOURCE_HEALTH_UNKNOWN: "mdi:help-circle",
        }.get(self.coordinator.vehicle_source_health, "mdi:help-circle")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        unavailable_since = self.coordinator.vehicle_source_unavailable_since
        return {
            "unavailable_since": (
                unavailable_since.isoformat()
                if unavailable_since is not None
                else None
            ),
            "grace_seconds": (
                self.coordinator.vehicle_source_unavailable_grace_seconds
            ),
            "unavailable_entities": list(
                self.coordinator.vehicle_source_unavailable_entities
            ),
        }

    @property
    def available(self) -> bool:
        return self.coordinator.last_update_success

    @property
    def device_info(self) -> dict[str, Any]:
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
        }


class FordTriplogLastJourneySensor(SensorEntity):
    """Expose the last completed individual trip as 'Last Tour'."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "last_journey"
    _attr_unique_id = "ford_triplog_last_journey"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_icon = "mdi:map-marker-path"

    def __init__(
        self,
        storage,
        translations: dict[str, str],
    ) -> None:
        self.storage = storage
        self.translations = translations
        self._trip: dict[str, Any] | None = None
        self._attr_native_value = None

    async def async_added_to_hass(self) -> None:
        """Load state and subscribe to last-trip updates."""

        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_TRIP_UPDATED,
                self._handle_trip_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_trip_update,
            )
        )
        await self._async_refresh()

    @callback
    def _handle_trip_update(self, *_args: Any) -> None:
        """Refresh immediately after a completed trip was stored."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def _async_refresh_and_write(self) -> None:
        """Refresh the sensor and write the new state."""

        await self._async_refresh()
        self.async_write_ha_state()

    async def _async_refresh(self) -> None:
        """Load the last completed individual trip."""

        self._trip = await self.storage.load_last_trip()

        if not self._trip:
            self._attr_native_value = None
            return

        end_time = self._trip.get("end_time")
        if not end_time:
            self._attr_native_value = None
            return

        try:
            timestamp = datetime.fromisoformat(str(end_time))
        except (TypeError, ValueError):
            self._attr_native_value = None
            return

        if timestamp.tzinfo is None:
            timestamp = timestamp.astimezone()

        self._attr_native_value = timestamp

    @property
    def available(self) -> bool:
        """Return whether trip data is available."""

        return self._trip is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return details of the last completed individual trip."""

        if not self._trip:
            return {"read_backend": "sqlite"}

        trip = self._trip
        end_time = str(trip.get("end_time") or "")
        return {
            "read_backend": "sqlite",
            "trip_id": trip.get("trip_id"),
            "date": end_time[:10] if len(end_time) >= 10 else None,
            "start_time": trip.get("start_time"),
            "end_time": trip.get("end_time"),
            "start_address": trip.get("start_address"),
            "end_address": trip.get("end_address"),
            "display_start_location": (
                trip.get("start_location")
                or trip.get("start_address")
            ),
            "display_end_location": (
                trip.get("end_location")
                or trip.get("end_address")
            ),
            "start_latitude": trip.get("start_latitude"),
            "start_longitude": trip.get("start_longitude"),
            "end_latitude": trip.get("end_latitude"),
            "end_longitude": trip.get("end_longitude"),
            "distance_km": trip.get("distance_km"),
            "duration_seconds": trip.get("duration_seconds"),
            "average_speed_kmh": trip.get("average_speed_kmh"),
        }

    @property
    def device_info(self):
        """Return device information."""

        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogLastJourneyOverviewSensor(SensorEntity):
    """Expose a dashboard-ready overview of the last completed Journey."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "last_journey_overview"
    _attr_unique_id = "ford_triplog_last_journey_overview"
    _attr_icon = "mdi:map-clock-outline"

    def __init__(
        self,
        coordinator,
        storage: FordTriplogJourneyStorage | None,
        translations: dict[str, str],
    ) -> None:
        self.coordinator = coordinator
        self.storage = storage
        self.translations = translations
        self._journey = None
        self._attr_native_value = None
        self._attributes: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        """Load state and subscribe to Journey updates."""

        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_JOURNEY_UPDATED,
                self._handle_journey_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_journey_update,
            )
        )
        await self._async_refresh()

    @callback
    def _handle_journey_update(self, *_args: Any) -> None:
        """Schedule a refresh after a Journey update."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def _async_refresh_and_write(self) -> None:
        """Refresh the sensor and write the new state."""

        await self._async_refresh()
        self.async_write_ha_state()

    @staticmethod
    def _parse_datetime(value: Any) -> datetime | None:
        """Parse one stored ISO timestamp."""

        if not value:
            return None

        try:
            return datetime.fromisoformat(str(value))
        except (TypeError, ValueError):
            return None

    @staticmethod
    def _seconds_between(start: Any, end: Any) -> int:
        """Return the non-negative duration between two timestamps."""

        start_dt = FordTriplogLastJourneyOverviewSensor._parse_datetime(start)
        end_dt = FordTriplogLastJourneyOverviewSensor._parse_datetime(end)

        if start_dt is None or end_dt is None:
            return 0

        return max(0, int((end_dt - start_dt).total_seconds()))

    @staticmethod
    def _format_duration_compact(seconds: Any) -> str:
        """Return a compact human-readable duration for the sensor state."""

        try:
            total_seconds = max(0, int(seconds or 0))
        except (TypeError, ValueError):
            total_seconds = 0

        hours, remainder = divmod(total_seconds, 3600)
        minutes = remainder // 60

        if hours:
            return f"{hours} h {minutes} min"

        return f"{minutes} min"

    @staticmethod
    def _format_clock(value: Any) -> str | None:
        """Return a compact local clock time."""

        timestamp = FordTriplogLastJourneyOverviewSensor._parse_datetime(value)
        if timestamp is None:
            return None

        return dt_util.as_local(timestamp).strftime("%H:%M")

    @staticmethod
    def _short_address(value: Any) -> str | None:
        """Return a compact address for dashboard output."""

        if value is None:
            return None

        if isinstance(value, str):
            value = value.strip()
            if not value:
                return None

            parts = [part.strip() for part in value.split(",") if part.strip()]
            return ", ".join(parts[:3]) if parts else value

        if isinstance(value, dict):
            formatted = format_address_short(value)
            return formatted or None

        return str(value)

    @staticmethod
    def _optional_number(value: Any, digits: int = 1) -> float | None:
        """Return a rounded number while preserving missing values."""

        if value is None:
            return None

        try:
            return round(float(value), digits)
        except (TypeError, ValueError):
            return None

    def _resolve_ha_zone_name(
        self,
        latitude: Any,
        longitude: Any,
    ) -> str | None:
        """Return the closest matching Home Assistant zone name."""

        if latitude is None or longitude is None or self.hass is None:
            return None

        try:
            point_lat = float(latitude)
            point_lon = float(longitude)
        except (TypeError, ValueError):
            return None

        closest: tuple[float, str] | None = None
        for state in self.hass.states.async_all("zone"):
            try:
                zone_lat = float(state.attributes.get("latitude"))
                zone_lon = float(state.attributes.get("longitude"))
                zone_radius = max(0.0, float(state.attributes.get("radius", 100)))
                distance_m = haversine_distance_m(
                    point_lat,
                    point_lon,
                    zone_lat,
                    zone_lon,
                )
            except (TypeError, ValueError):
                continue

            if distance_m > zone_radius:
                continue

            if state.entity_id == "zone.home":
                zone_name = "Home"
            else:
                zone_name = str(
                    state.attributes.get("friendly_name")
                    or state.name
                    or state.entity_id.split(".", 1)[-1]
                ).strip()

            if not zone_name:
                continue

            if closest is None or distance_m < closest[0]:
                closest = (distance_m, zone_name)

        return closest[1] if closest else None

    def _resolve_known_location(
        self,
        *,
        latitude: Any,
        longitude: Any,
        existing_location: Any = None,
        address: Any = None,
        existing_source: Any = None,
    ) -> tuple[str | None, str | None, dict[str, Any] | None]:
        """Resolve display location using zone -> user place -> existing data."""

        zone_name = self._resolve_ha_zone_name(latitude, longitude)
        if zone_name:
            return zone_name, "ha_zone", None

        user_place_storage = getattr(
            self.coordinator, "user_place_storage", None
        )
        if user_place_storage is not None:
            place = user_place_storage.resolve_cached(latitude, longitude)
            if place and place.get("name"):
                return str(place["name"]), "user_place", place

        resolved = existing_location or self._short_address(address)
        return resolved, existing_source, None

    def _item_start_location(self, item: Any) -> str | None:
        """Return the resolved start location of an item."""

        if getattr(item, "item_type", None) == "trip":
            location, _source, _place = self._resolve_known_location(
                latitude=getattr(item, "start_latitude", None),
                longitude=getattr(item, "start_longitude", None),
                existing_location=getattr(item, "start_location", None),
                address=getattr(item, "start_address", None),
                existing_source=getattr(item, "start_location_source", None),
            )
            return location

        location, _source, _place = self._resolve_known_location(
            latitude=getattr(item, "latitude", None),
            longitude=getattr(item, "longitude", None),
            existing_location=getattr(item, "location", None),
            address=getattr(item, "address", None),
            existing_source=getattr(item, "location_source", None),
        )
        return location

    def _item_end_location(self, item: Any) -> str | None:
        """Return the resolved end location of an item."""

        if getattr(item, "item_type", None) == "trip":
            location, _source, _place = self._resolve_known_location(
                latitude=getattr(item, "end_latitude", None),
                longitude=getattr(item, "end_longitude", None),
                existing_location=getattr(item, "end_location", None),
                address=getattr(item, "end_address", None),
                existing_source=getattr(item, "end_location_source", None),
            )
            return location

        location, _source, _place = self._resolve_known_location(
            latitude=getattr(item, "latitude", None),
            longitude=getattr(item, "longitude", None),
            existing_location=getattr(item, "location", None),
            address=getattr(item, "address", None),
            existing_source=getattr(item, "location_source", None),
        )
        return location

    def _item_location_details(
        self,
        item: Any,
        *,
        endpoint: str | None = None,
    ) -> dict[str, Any]:
        """Return location details for one Journey item."""

        if getattr(item, "item_type", None) == "trip":
            prefix = endpoint or "end"
            latitude = getattr(item, f"{prefix}_latitude", None)
            longitude = getattr(item, f"{prefix}_longitude", None)
            address = getattr(item, f"{prefix}_address", None)
            existing_source = getattr(
                item,
                f"{prefix}_location_source",
                None,
            )
            location, location_source, place = self._resolve_known_location(
                latitude=latitude,
                longitude=longitude,
                existing_location=getattr(item, f"{prefix}_location", None),
                address=address,
                existing_source=existing_source,
            )
            result = {
                "location": location,
                "address": self._short_address(address),
                "latitude": latitude,
                "longitude": longitude,
                "location_source": location_source,
            }
            if place:
                result.update(
                    {
                        "user_place_id": place.get("place_id"),
                        "user_place_name": place.get("name"),
                        "user_place_distance_m": place.get("distance_m"),
                    }
                )
            return result

        latitude = getattr(item, "latitude", None)
        longitude = getattr(item, "longitude", None)
        address = getattr(item, "address", None)
        location, location_source, place = self._resolve_known_location(
            latitude=latitude,
            longitude=longitude,
            existing_location=getattr(item, "location", None),
            address=address,
            existing_source=getattr(item, "location_source", None),
        )
        result = {
            "location": location,
            "address": self._short_address(address),
            "latitude": latitude,
            "longitude": longitude,
            "location_source": location_source,
        }
        if place:
            result.update(
                {
                    "user_place_id": place.get("place_id"),
                    "user_place_name": place.get("name"),
                    "user_place_distance_m": place.get("distance_m"),
                }
            )
        return result

    def _build_timeline(self, journey) -> tuple[list[dict[str, Any]], int]:
        """Build start, trip, pause and end timeline entries."""

        timeline: list[dict[str, Any]] = []
        total_pause_seconds = 0
        items = list(journey.items)

        first_item = items[0] if items else None
        last_item = items[-1] if items else None

        if first_item is not None:
            start_location = self._item_start_location(first_item)
        else:
            start_location, _start_source, _start_place = (
                self._resolve_known_location(
                    latitude=journey.start_latitude,
                    longitude=journey.start_longitude,
                    address=journey.start_address,
                )
            )

        if last_item is not None:
            end_location = self._item_end_location(last_item)
        else:
            end_location, _end_source, _end_place = (
                self._resolve_known_location(
                    latitude=journey.end_latitude,
                    longitude=journey.end_longitude,
                    address=journey.end_address,
                )
            )

        timeline.append(
            {
                "type": "start",
                "time": journey.start_time,
                "time_formatted": self._format_clock(journey.start_time),
                "location": start_location,
                "display_location": start_location,
                "address": self._short_address(journey.start_address),
                "latitude": journey.start_latitude,
                "longitude": journey.start_longitude,
            }
        )

        for index, item in enumerate(items):
            duration_seconds = (
                getattr(item, "duration_seconds", None)
                or self._seconds_between(item.start_time, item.end_time)
            )

            if item.item_type == "trip":
                distance_km = self._optional_number(
                    getattr(item, "distance_km", None),
                    1,
                )

                start_details = self._item_location_details(
                    item, endpoint="start"
                )
                end_details = self._item_location_details(
                    item, endpoint="end"
                )

                entry = {
                    "type": "trip",
                    "id": item.item_id,
                    "start_time": item.start_time,
                    "end_time": item.end_time,
                    "start_time_formatted": self._format_clock(item.start_time),
                    "end_time_formatted": self._format_clock(item.end_time),
                    "duration_seconds": duration_seconds,
                    "duration": format_duration(duration_seconds),
                    "start_location": start_details.get("location"),
                    "end_location": end_details.get("location"),
                    "display_start_location": start_details.get("location"),
                    "display_end_location": end_details.get("location"),
                    "start_address": self._short_address(
                        getattr(item, "start_address", None)
                    ),
                    "end_address": self._short_address(
                        getattr(item, "end_address", None)
                    ),
                    "start_latitude": getattr(
                        item,
                        "start_latitude",
                        None,
                    ),
                    "start_longitude": getattr(
                        item,
                        "start_longitude",
                        None,
                    ),
                    "end_latitude": getattr(item, "end_latitude", None),
                    "end_longitude": getattr(item, "end_longitude", None),
                    "start_location_source": start_details.get(
                        "location_source"
                    ),
                    "end_location_source": end_details.get(
                        "location_source"
                    ),
                    "start_user_place_id": start_details.get(
                        "user_place_id"
                    ),
                    "start_user_place_name": start_details.get(
                        "user_place_name"
                    ),
                    "start_user_place_distance_m": start_details.get(
                        "user_place_distance_m"
                    ),
                    "end_user_place_id": end_details.get("user_place_id"),
                    "end_user_place_name": end_details.get("user_place_name"),
                    "end_user_place_distance_m": end_details.get(
                        "user_place_distance_m"
                    ),
                    "distance_km": distance_km,
                }
            else:
                continue

            timeline.append(
                {
                    key: value
                    for key, value in entry.items()
                    if value is not None
                }
            )

            if index >= len(items) - 1:
                continue

            next_item = items[index + 1]
            pause_seconds = self._seconds_between(
                item.end_time,
                next_item.start_time,
            )

            if pause_seconds <= 0:
                continue

            total_pause_seconds += pause_seconds
            pause_location = self._item_location_details(
                item,
                endpoint="end",
            )

            pause_id = build_pause_id(item.item_id, next_item.item_id)
            override = getattr(journey, "pause_overrides", {}).get(
                pause_id, {}
            )
            if not isinstance(override, dict):
                override = {}

            auto_place = None
            user_place_storage = getattr(
                self.coordinator, "user_place_storage", None
            )
            if user_place_storage is not None:
                auto_place = user_place_storage.resolve_cached(
                    pause_location.get("latitude"),
                    pause_location.get("longitude"),
                )

            pause_entry = {
                "type": "pause",
                "id": pause_id,
                "start_time": item.end_time,
                "end_time": next_item.start_time,
                "start_time_formatted": self._format_clock(item.end_time),
                "end_time_formatted": self._format_clock(
                    next_item.start_time
                ),
                "duration_seconds": pause_seconds,
                "duration": format_duration(pause_seconds),
                "after": item.item_type,
                "before": next_item.item_type,
                **pause_location,
                "category": (
                    override.get("category")
                    or (auto_place or {}).get("category")
                ),
                "title": override.get("title"),
                "note": (
                    override.get("note")
                    or (auto_place or {}).get("description")
                ),
                "user_place_id": (auto_place or {}).get("place_id"),
                "user_place_name": (auto_place or {}).get("name"),
                "user_place_distance_m": (auto_place or {}).get("distance_m"),
                "cost_total": override.get("cost_total"),
                "currency": override.get("currency"),
                "edited": bool(override),
                "updated_at": override.get("updated_at"),
            }

            manual_location = override.get("location")
            if manual_location:
                pause_entry["location"] = manual_location
                pause_entry["display_location"] = manual_location
                pause_entry["location_source"] = "manual"
            elif (
                pause_location.get("location_source") != "ha_zone"
                and auto_place
                and auto_place.get("name")
            ):
                pause_entry["location"] = auto_place["name"]
                pause_entry["display_location"] = auto_place["name"]
                pause_entry["location_source"] = "user_place"

            timeline.append(
                {
                    key: value
                    for key, value in pause_entry.items()
                    if value is not None
                }
            )

        timeline.append(
            {
                "type": "end",
                "time": journey.end_time,
                "time_formatted": self._format_clock(journey.end_time),
                "location": end_location,
                "display_location": end_location,
                "address": self._short_address(journey.end_address),
                "latitude": journey.end_latitude,
                "longitude": journey.end_longitude,
            }
        )

        allowed_fields = {
            "start": {
                "type",
                "time_formatted",
                "location",
            },
            "trip": {
                "type",
                "start_time_formatted",
                "end_time_formatted",
                "duration",
                "distance_km",
                "start_location",
                "end_location",
            },
            "pause": {
                "type",
                "id",
                "start_time",
                "end_time",
                "start_time_formatted",
                "duration_seconds",
                "duration",
                "title",
                "category",
                "location",
                "note",
                "cost_total",
                "currency",
                "edited",
            },
            "end": {
                "type",
                "time_formatted",
                "location",
            },
        }

        compact_timeline = [
            {
                key: value
                for key, value in entry.items()
                if key in allowed_fields.get(
                    str(entry.get("type") or ""),
                    {"type"},
                )
                and value is not None
            }
            for entry in timeline
        ]

        return compact_timeline, total_pause_seconds

    async def _async_refresh(self) -> None:
        """Load and prepare the last completed Journey."""

        if self.storage is None:
            self._journey = None
            self._attr_native_value = None
            self._attributes = {}
            return

        self._journey = await self.storage.load_last_journey()

        if self._journey is None:
            self._attr_native_value = None
            self._attributes = {}
            return

        journey = self._journey
        timeline, pause_seconds = self._build_timeline(journey)

        distance = round(float(journey.distance_km or 0), 1)
        total_duration = int(journey.total_duration_seconds or 0)

        items = list(journey.items)
        first_item = items[0] if items else None
        last_item = items[-1] if items else None

        self._attr_native_value = (
            f"{distance:g} km · "
            f"{self._format_duration_compact(total_duration)}"
        )

        self._attributes = {
            "date": journey.date,
            "distance_km": distance,
            "total_duration": format_duration(total_duration),
            "driving_duration": format_duration(
                journey.driving_duration_seconds
            ),
            "pause_duration": format_duration(pause_seconds),
            "timeline": timeline,
        }

    @property
    def available(self) -> bool:
        """Return whether Journey data is available."""

        return self._journey is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return dashboard-ready Journey attributes."""

        return self._attributes

    @property
    def device_info(self):
        """Return device information."""

        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogJourneyHistorySensor(FordTriplogLastJourneyOverviewSensor):
    """Expose the archived Journey for the selected History date."""

    _attr_has_entity_name = True
    _attr_translation_key = "journey_history"
    _attr_unique_id = "ford_triplog_journey_history"
    _attr_icon = "mdi:map-clock-outline"

    def __init__(
        self,
        coordinator,
        storage,
        translations,
        entry_id: str,
        receipt_storage=None,
    ) -> None:
        super().__init__(coordinator, storage, translations)
        self.entry_id = entry_id
        self.receipt_storage = receipt_storage
        self._selected_date = None
        self._journeys = []

    @property
    def _selection_key(self) -> str:
        return f"route_history_selected_date_{self.entry_id}"

    async def async_added_to_hass(self) -> None:
        """Load state and subscribe to Journey rebuild/update notifications."""

        data = self.hass.data[DOMAIN][self.entry_id]
        data["journey_history_sensor"] = self
        self._selected_date = data.get(self._selection_key)

        # This subclass overrides the parent lifecycle hook, so it must
        # explicitly retain the parent Journey update subscription. Without
        # this, a rebuilt Journey is written to SQLite but the selected-date
        # History sensor keeps its stale attributes until the date is changed
        # or the integration is reloaded.
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_JOURNEY_UPDATED,
                self._handle_journey_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_journey_update,
            )
        )

        await self._async_refresh()

    async def async_will_remove_from_hass(self) -> None:
        data = self.hass.data.get(DOMAIN, {}).get(self.entry_id, {})
        if data.get("journey_history_sensor") is self:
            data.pop("journey_history_sensor", None)

    async def async_set_selected_date(self, selected_date: str | None) -> None:
        self._selected_date = selected_date
        await self._async_refresh()
        self.async_write_ha_state()

    async def _async_pause_receipts_by_id(
        self,
    ) -> dict[str, list[dict[str, Any]]]:
        """Return stored pause receipts grouped by pause ID."""

        grouped: dict[str, list[dict[str, Any]]] = {}

        if self.receipt_storage is None:
            return grouped

        try:
            receipts = await self.receipt_storage.async_list()
        except (OSError, RuntimeError, ValueError):
            _LOGGER.exception("Unable to load pause receipts for Journey History")
            return grouped

        for receipt in receipts:
            if str(receipt.get("target_type") or "") != "pause":
                continue

            target_id = str(receipt.get("target_id") or "").strip()
            receipt_id = str(receipt.get("receipt_id") or "").strip()
            if not target_id or not receipt_id:
                continue

            signed_path = async_sign_path(
                self.hass,
                f"/api/sunrise_ford_triplog/receipts/{receipt_id}",
                timedelta(hours=24),
                use_content_user=True,
            )

            item = {
                "receipt_id": receipt_id,
                "filename": (
                    receipt.get("original_filename")
                    or receipt.get("filename")
                    or receipt_id
                ),
                "stored_filename": receipt.get("filename"),
                "media_type": receipt.get("media_type"),
                "size_bytes": receipt.get("size_bytes"),
                "created_at": receipt.get("created_at"),
                "note": receipt.get("note"),
                "receipt_url": signed_path,
            }

            grouped.setdefault(target_id, []).append(
                {
                    key: value
                    for key, value in item.items()
                    if value is not None
                }
            )

        return grouped

    @staticmethod
    def _build_pause_receipt_entries(
        timeline: list[dict[str, Any]],
        receipts_by_pause: dict[str, list[dict[str, Any]]],
    ) -> list[dict[str, Any]]:
        """Build compact pause entries that actually have receipts."""

        pause_entries: list[dict[str, Any]] = []

        for entry in timeline:
            if str(entry.get("type") or "") != "pause":
                continue

            pause_id = str(entry.get("id") or "").strip()
            if not pause_id:
                continue

            receipts = receipts_by_pause.get(pause_id, [])
            if not receipts:
                continue

            pause_entry = {
                "pause_id": pause_id,
                "start_time": entry.get("start_time"),
                "end_time": entry.get("end_time"),
                "start_time_formatted": entry.get("start_time_formatted"),
                "duration_seconds": entry.get("duration_seconds"),
                "duration": entry.get("duration"),
                "title": entry.get("title"),
                "category": entry.get("category"),
                "location": entry.get("location"),
                "note": entry.get("note"),
                "cost_total": entry.get("cost_total"),
                "currency": entry.get("currency"),
                "receipts": receipts,
            }

            pause_entries.append(
                {
                    key: value
                    for key, value in pause_entry.items()
                    if value is not None
                }
            )

        return pause_entries

    @staticmethod
    def _items_for_date(journey: Any, selected_date: str) -> list[Any]:
        """Return Journey items that started on the selected local date."""

        return [
            item
            for item in list(getattr(journey, "items", []) or [])
            if _local_calendar_date(getattr(item, "start_time", None))
            == selected_date
        ]

    @staticmethod
    def _daily_journey_view(journey: Any, items: list[Any], date_value: str):
        """Return a shallow Journey view containing only one calendar day."""

        daily = copy.copy(journey)
        daily.items = list(items)
        daily.date = date_value

        if not items:
            return daily

        first_item = items[0]
        last_item = items[-1]
        daily.start_time = getattr(first_item, "start_time", None)
        daily.end_time = getattr(last_item, "end_time", None)

        if getattr(first_item, "item_type", None) == "trip":
            daily.start_address = getattr(first_item, "start_address", None)
            daily.start_latitude = getattr(first_item, "start_latitude", None)
            daily.start_longitude = getattr(first_item, "start_longitude", None)
        else:
            daily.start_address = getattr(first_item, "address", None)
            daily.start_latitude = getattr(first_item, "latitude", None)
            daily.start_longitude = getattr(first_item, "longitude", None)

        if getattr(last_item, "item_type", None) == "trip":
            daily.end_address = getattr(last_item, "end_address", None)
            daily.end_latitude = getattr(last_item, "end_latitude", None)
            daily.end_longitude = getattr(last_item, "end_longitude", None)
        else:
            daily.end_address = getattr(last_item, "address", None)
            daily.end_latitude = getattr(last_item, "latitude", None)
            daily.end_longitude = getattr(last_item, "longitude", None)

        return daily

    async def _async_refresh(self) -> None:
        """Load and aggregate Journey content for the selected calendar date."""

        if self.storage is None or not self._selected_date:
            self._journey = None
            self._journeys = []
            self._attr_native_value = None
            self._attributes = {}
            return

        all_journeys = await self.storage.get_all_journeys()
        daily_matches: list[tuple[Any, list[Any]]] = []

        for journey in all_journeys:
            day_items = self._items_for_date(journey, self._selected_date)
            if day_items:
                daily_matches.append((journey, day_items))
                continue

            # Backward compatibility for old/empty Journeys that do not have
            # usable item timestamps.
            if (
                not list(getattr(journey, "items", []) or [])
                and str(journey.date or "") == self._selected_date
            ):
                daily_matches.append((journey, []))

        daily_matches.sort(
            key=lambda pair: (
                str(
                    getattr(pair[1][0], "start_time", None)
                    if pair[1]
                    else getattr(pair[0], "start_time", "")
                    or ""
                ),
                str(getattr(pair[0], "journey_id", "") or ""),
            )
        )

        matches = [pair[0] for pair in daily_matches]
        self._journeys = matches
        self._attr_native_value = self._selected_date

        if not daily_matches:
            self._journey = None
            self._attributes = {
                "date": self._selected_date,
                "journey_count": 0,
                "journeys": [],
            }
            return

        self._journey = matches[-1]

        def _number(value: Any) -> float:
            try:
                return float(value or 0)
            except (TypeError, ValueError):
                return 0.0

        timeline: list[dict[str, Any]] = []
        pause_seconds = 0
        receipts_by_pause = await self._async_pause_receipts_by_id()
        slices: list[tuple[Any, list[Any], Any]] = []

        for journey, day_items in daily_matches:
            daily_journey = (
                self._daily_journey_view(
                    journey, day_items, self._selected_date
                )
                if day_items
                else journey
            )
            journey_timeline, journey_pause_seconds = self._build_timeline(
                daily_journey
            )
            timeline.extend(journey_timeline)
            pause_seconds += int(journey_pause_seconds or 0)
            slices.append((journey, day_items, daily_journey))

        selected_items = [
            item
            for _journey, day_items, _daily in slices
            for item in day_items
        ]
        fallback_journeys = [
            journey
            for journey, day_items, _daily in slices
            if not day_items
        ]
        trip_items = [
            item
            for item in selected_items
            if getattr(item, "item_type", None) == "trip"
        ]

        distance_km = sum(
            _number(getattr(item, "distance_km", None))
            for item in trip_items
        ) + sum(_number(j.distance_km) for j in fallback_journeys)
        driving_duration_seconds = sum(
            int(
                getattr(item, "duration_seconds", None)
                or _interval_seconds(item.start_time, item.end_time)
            )
            for item in trip_items
        ) + sum(
            int(j.driving_duration_seconds or 0)
            for j in fallback_journeys
        )
        total_duration_seconds = sum(
            _interval_seconds(daily.start_time, daily.end_time)
            for _journey, day_items, daily in slices
            if day_items
        ) + sum(
            int(j.total_duration_seconds or 0)
            for j in fallback_journeys
        )

        pause_receipt_entries = self._build_pause_receipt_entries(
            timeline, receipts_by_pause
        )

        daily_summaries = []
        for journey, day_items, daily in slices:
            if day_items:
                daily_summaries.append(
                    {
                        "journey_id": journey.journey_id,
                        "date": self._selected_date,
                        "start_time": daily.start_time,
                        "end_time": daily.end_time,
                        "distance_km": round(
                            sum(
                                _number(getattr(item, "distance_km", None))
                                for item in day_items
                                if getattr(item, "item_type", None) == "trip"
                            ),
                            1,
                        ),
                        "trip_count": sum(
                            1
                            for item in day_items
                            if getattr(item, "item_type", None) == "trip"
                        ),
                    }
                )
            else:
                daily_summaries.append(
                    {
                        "journey_id": journey.journey_id,
                        "date": journey.date,
                        "start_time": journey.start_time,
                        "end_time": journey.end_time,
                        "distance_km": journey.distance_km,
                        "trip_count": journey.trip_count,
                    }
                )

        self._attributes = {
            "date": self._selected_date,
            "journey_count": len(daily_matches),
            "journey_id": matches[-1].journey_id,
            "distance_km": round(distance_km, 1),
            "total_duration": format_duration(total_duration_seconds),
            "driving_duration": format_duration(driving_duration_seconds),
            "pause_duration": format_duration(pause_seconds),
            "timeline": timeline,
            "pause_receipts": pause_receipt_entries,
            "pause_receipt_count": sum(
                len(entry.get("receipts", []))
                for entry in pause_receipt_entries
            ),
            "journeys": daily_summaries,
        }

    @property
    def available(self) -> bool:
        return bool(self._selected_date)


class FordTriplogLastRouteSensor(SensorEntity):
    """Expose the last stored Route Tracker track as GeoJSON."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _unrecorded_attributes = frozenset({"geojson"})
    _attr_translation_key = "last_route"
    _attr_unique_id = "ford_triplog_last_route"
    _attr_icon = "mdi:map-marker-path"

    def __init__(
        self,
        coordinator,
        storage: FordTriplogRouteStorage | None,
    ) -> None:
        self.coordinator = coordinator
        self.storage = storage
        self._route: dict[str, Any] | None = None
        self._attr_native_value = None
        self._attributes: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        """Load the latest route and subscribe to completed-route updates."""

        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_ROUTE_UPDATED,
                self._handle_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_update,
            )
        )
        await self._async_refresh()

    @callback
    def _handle_update(self, *_args: Any) -> None:
        """Refresh immediately after a completed route was stored."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def _async_refresh_and_write(self) -> None:
        """Refresh and write the current route state."""

        await self._async_refresh()
        self.async_write_ha_state()

    async def _async_refresh(self) -> None:
        """Load the most recently stored route and build GeoJSON."""

        if self.storage is None:
            self._route = None
            self._attr_native_value = None
            self._attributes = {}
            return

        route = await self.storage.async_load_latest_route()
        if not route:
            self._route = None
            self._attr_native_value = None
            self._attributes = {}
            return

        valid_points: list[dict[str, Any]] = []
        coordinates: list[list[float]] = []

        for point in route.get("points", []):
            if not isinstance(point, dict):
                continue
            try:
                latitude = float(point.get("latitude"))
                longitude = float(point.get("longitude"))
            except (TypeError, ValueError):
                continue

            coordinates.append([longitude, latitude])
            valid_points.append(point)

        if not coordinates:
            self._route = route
            self._attr_native_value = None
            self._attributes = {}
            return

        trip_id = str(route.get("trip_id") or "")
        source_type = route.get("source_type")
        start_time = valid_points[0].get("timestamp")
        end_time = valid_points[-1].get("timestamp")

        selected_geometry, geometry_source, match_status, match_reason = (
            choose_display_geometry(route)
        )
        selected_geometry = selected_geometry or {"type": "LineString", "coordinates": []}
        display_coordinates = geometry_coordinates(selected_geometry)
        osrm_distance_km = None
        osrm_confidence = None
        osrm_matched_tracepoints = None
        osrm_unmatched_tracepoints = None

        if geometry_source == "osrm":
            matched_route = route.get("matched_route") or {}
            if match_status == "complete":
                try:
                    osrm_distance_km = round(float(matched_route.get("distance_m")) / 1000, 3)
                except (TypeError, ValueError):
                    osrm_distance_km = None
            osrm_confidence = matched_route.get("confidence")
            osrm_matched_tracepoints = matched_route.get("matched_tracepoints")
            osrm_unmatched_tracepoints = matched_route.get("unmatched_tracepoints")

        # Missing GPS sections remain disconnected; never draw artificial
        # direct endpoint lines. The original GPS points remain stored.
        geojson = {
            "type": "Feature",
            "properties": {
                "trip_id": trip_id,
                "source_type": source_type,
                "geometry_source": geometry_source,
                "gps_quality_filtered": has_quality(valid_points) and geometry_source == "raw",
                "direct_line": geometry_source == "direct",
                "osrm_match_status": match_status,
                "osrm_match_reason": match_reason,
                "route_incomplete": match_status in ("incomplete", "partial"),
            },
            "geometry": selected_geometry,
        }

        self._route = route
        self._attr_native_value = trip_id or len(display_coordinates)

        position_coordinates = display_coordinates or coordinates
        start_longitude, start_latitude = position_coordinates[0]
        end_longitude, end_latitude = position_coordinates[-1]
        center_latitude = (
            sum(coord[1] for coord in position_coordinates)
            / len(position_coordinates)
        )
        center_longitude = (
            sum(coord[0] for coord in position_coordinates)
            / len(position_coordinates)
        )

        self._attributes = {
            "trip_id": trip_id or None,
            "source_type": source_type,
            "geometry_source": geometry_source,
            "direct_line": geometry_source == "direct",
            "osrm_match_status": match_status,
            "osrm_match_reason": match_reason,
            "route_incomplete": match_status in ("incomplete", "partial"),
            "point_count": len(display_coordinates),
            "raw_point_count": len(coordinates),
            "start_time": start_time,
            "end_time": end_time,
            "start_latitude": start_latitude,
            "start_longitude": start_longitude,
            "end_latitude": end_latitude,
            "end_longitude": end_longitude,
            # Home Assistant map-compatible position. Keep this on the route
            # start so map cards open at the beginning of the drive.
            "latitude": start_latitude,
            "longitude": start_longitude,
            # Preserve the previous geometric centre as explicit metadata.
            "center_latitude": center_latitude,
            "center_longitude": center_longitude,
            "osrm_distance_km": osrm_distance_km,
            "osrm_confidence": osrm_confidence,
            "osrm_matched_tracepoints": osrm_matched_tracepoints,
            "osrm_unmatched_tracepoints": osrm_unmatched_tracepoints,
            "geojson": geojson,
        }

    @property
    def available(self) -> bool:
        """Return whether a stored route is available."""

        return self._route is not None and bool(self._attributes)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return route metadata and the map-ready GeoJSON feature."""

        return {
            key: value
            for key, value in self._attributes.items()
            if value is not None
        }

    @property
    def device_info(self):
        """Return device information."""

        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogRouteHistorySensor(SensorEntity):
    """Expose all stored routes for the selected historical date."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _unrecorded_attributes = frozenset({"geojson"})
    _attr_translation_key = "route_history"
    _attr_unique_id = "ford_triplog_route_history"
    _attr_icon = "mdi:map-clock-outline"

    def __init__(
        self,
        coordinator,
        storage: FordTriplogRouteStorage | None,
        entry_id: str,
    ) -> None:
        self.coordinator = coordinator
        self.storage = storage
        self.entry_id = entry_id
        self._selected_date: str | None = None
        self._attr_native_value = None
        self._attributes: dict[str, Any] = {}

    @property
    def _selection_key(self) -> str:
        return f"route_history_selected_date_{self.entry_id}"

    async def async_added_to_hass(self) -> None:
        """Register this sensor for direct updates from the date select."""

        data = self.hass.data[DOMAIN][self.entry_id]
        data["route_history_sensor"] = self
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_vehicle_context_update,
            )
        )

        self._selected_date = data.get(self._selection_key)
        _LOGGER.debug(
            "Route History initial date: %s",
            self._selected_date,
        )
        await self._async_refresh()

    @callback
    def _handle_vehicle_context_update(self, *_args: Any) -> None:
        """Refresh Route History when the dashboard vehicle changes."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def async_will_remove_from_hass(self) -> None:
        """Remove the shared sensor reference on unload."""

        data = self.hass.data.get(DOMAIN, {}).get(self.entry_id, {})
        if data.get("route_history_sensor") is self:
            data.pop("route_history_sensor", None)

    async def async_set_selected_date(self, selected_date: str | None) -> None:
        """Set the selected date and refresh the history immediately."""

        self._selected_date = selected_date
        _LOGGER.debug(
            "Route History direct date update to %s",
            selected_date,
        )
        await self._async_refresh()
        self.async_write_ha_state()

    async def _async_refresh_and_write(self) -> None:
        await self._async_refresh()
        self.async_write_ha_state()

    async def _async_refresh(self) -> None:
        if self.storage is None:
            self._attr_native_value = None
            self._attributes = {}
            return

        selected_date = self._selected_date
        if not selected_date:
            self._attr_native_value = None
            self._attributes = {}
            return

        routes = await self.storage.async_load_routes_for_date(selected_date)
        trip_ids = [
            str(route.get("trip_id"))
            for route in routes
            if route.get("trip_id")
        ]

        collection = await async_build_route_feature_collection(
            self.storage,
            trip_ids,
            journey_date=selected_date,
        )
        properties = collection.get("properties", {})

        _LOGGER.debug(
            "Route History loaded date=%s routes=%s osrm=%s raw=%s missing=%s",
            selected_date,
            properties.get("route_count", 0),
            properties.get("osrm_route_count", 0),
            properties.get("raw_route_count", 0),
            properties.get("missing_route_count", 0),
        )

        coordinates: list[list[float]] = []
        for feature in collection.get("features", []):
            coordinates.extend(geometry_coordinates(feature.get("geometry")))

        attrs = {
            "date": selected_date,
            "trip_ids": trip_ids,
            "route_count": properties.get("route_count", 0),
            "feature_count": properties.get("feature_count", 0),
            "direct_route_count": properties.get("direct_route_count", 0),
            "osrm_route_count": properties.get("osrm_route_count", 0),
            "raw_route_count": properties.get("raw_route_count", 0),
            "missing_route_count": properties.get("missing_route_count", 0),
            "missing_trip_ids": properties.get("missing_trip_ids", []),
            "geojson": collection,
        }

        if coordinates:
            start_longitude = float(coordinates[0][0])
            start_latitude = float(coordinates[0][1])
            end_longitude = float(coordinates[-1][0])
            end_latitude = float(coordinates[-1][1])
            center_latitude = (
                sum(float(c[1]) for c in coordinates) / len(coordinates)
            )
            center_longitude = (
                sum(float(c[0]) for c in coordinates) / len(coordinates)
            )

            attrs.update(
                {
                    "start_latitude": start_latitude,
                    "start_longitude": start_longitude,
                    "end_latitude": end_latitude,
                    "end_longitude": end_longitude,
                    # Home Assistant map-compatible position. For a day with
                    # multiple routes this is the start of the first route.
                    "latitude": start_latitude,
                    "longitude": start_longitude,
                    "center_latitude": center_latitude,
                    "center_longitude": center_longitude,
                }
            )

        self._attr_native_value = selected_date
        self._attributes = attrs

    @property
    def available(self) -> bool:
        return bool(self._attributes)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._attributes

    @property
    def device_info(self):
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogSensorBase(SensorEntity):
    """Base sensor."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, coordinator, history, translations) -> None:
        self.coordinator = coordinator
        self.history = history
        self.translations = translations
        self._value = None


    async def async_added_to_hass(self) -> None:
        """Entity added to Home Assistant."""

        self.async_on_remove(
            self.coordinator.async_add_listener(
                self._handle_update
            )
        )

        await self.async_update()

    async def async_update(self) -> None:
        """Update the sensor from the shared history snapshot."""
        statistics, last_trip = await self.history.get_sensor_data()

        self.update_values(statistics, last_trip)

    def update_values(self, statistics, last_trip):
        pass
   
    def _handle_update(self) -> None:
        self.hass.async_create_task(self._async_handle_update())

    async def _async_handle_update(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    @property
    def native_value(self):
        return self._value

    @property
    def available(self):
        return self._value is not None

    @property
    def device_info(self):
        return {
            "identifiers": {
                (DOMAIN, DOMAIN)
            },
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogTopDaySensor(SensorEntity):
    """Expose the calendar day with the highest total Journey distance."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "top_day"
    _attr_unique_id = "ford_triplog_top_day"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:calendar-star"

    def __init__(
        self,
        journey_storage: FordTriplogJourneyStorage | None,
        route_storage: FordTriplogRouteStorage | None,
        database,
        read_backend,
        translations: dict[str, Any],
    ) -> None:
        self.journey_storage = journey_storage
        self.route_storage = route_storage
        self.database = database
        self.read_backend = read_backend
        self.translations = translations
        self._attr_native_value = None
        self._attributes: dict[str, Any] = {}
        self._top_date: str | None = None

    async def async_added_to_hass(self) -> None:
        """Load Top Day and refresh it after Journey changes."""

        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_JOURNEY_UPDATED,
                self._handle_journey_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_journey_update,
            )
        )
        await self._async_refresh()

    @callback
    def _handle_journey_update(self, *_args: Any) -> None:
        """Schedule a Top Day refresh after Journey maintenance."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def _async_refresh_and_write(self) -> None:
        """Refresh and write Top Day."""

        await self._async_refresh()
        self.async_write_ha_state()

    @staticmethod
    def _optional_number(value: Any, digits: int = 2) -> float:
        try:
            return round(float(value or 0), digits)
        except (TypeError, ValueError):
            return 0.0

    @staticmethod
    def _get(item: Any, key: str, default: Any = None) -> Any:
        if isinstance(item, dict):
            return item.get(key, default)
        return getattr(item, key, default)

    @staticmethod
    def _items(journey: Any) -> list[Any]:
        value = FordTriplogTopDaySensor._get(journey, "items", [])
        return list(value or [])

    @staticmethod
    def _compact_location(value: Any) -> str | None:
        if value is None:
            return None

        if isinstance(value, dict):
            road = (
                value.get("road")
                or value.get("pedestrian")
                or value.get("path")
                or value.get("amenity")
                or value.get("name")
            )
            house = value.get("house_number")
            postcode = value.get("postcode")
            city = (
                value.get("city")
                or value.get("town")
                or value.get("village")
                or value.get("municipality")
            )

            street = " ".join(
                str(part).strip()
                for part in (road, house)
                if part
            ).strip()
            postal_city = " ".join(
                str(part).strip()
                for part in (postcode, city)
                if part
            ).strip()

            parts = [
                part
                for part in (street or None, postal_city or None)
                if part
            ]
            if parts:
                return ", ".join(parts)

            value = value.get("display_name") or value.get("display")

        text = str(value or "").strip()
        if not text:
            return None

        parts = [part.strip() for part in text.split(",") if part.strip()]
        if len(parts) <= 3:
            return text

        postcode_index = next(
            (
                index
                for index, part in enumerate(parts)
                if part.isdigit() and 4 <= len(part) <= 5
            ),
            None,
        )

        if postcode_index is not None:
            postcode = parts[postcode_index]
            if len(parts) >= 3 and parts[0].isdigit():
                street = f"{parts[1]} {parts[0]}".strip()
                city = parts[2]
            else:
                street = parts[0]
                city = parts[1] if len(parts) > 1 else None

            postal_city = " ".join(
                part for part in (postcode, city) if part
            )
            return ", ".join(
                part for part in (street, postal_city) if part
            )

        return ", ".join(parts[:3])

    def _journey_start_location(self, journey) -> str | None:
        items = self._items(journey)
        first_item = items[0] if items else None

        if (
            first_item is not None
            and self._get(first_item, "item_type") == "trip"
        ):
            location = self._get(first_item, "start_location")
            compact = self._compact_location(location)
            if compact:
                return compact

            compact = self._compact_location(
                self._get(first_item, "start_address")
            )
            if compact:
                return compact

        return self._compact_location(
            self._get(journey, "start_address")
        )

    def _journey_end_location(self, journey) -> str | None:
        items = self._items(journey)
        last_item = items[-1] if items else None

        if last_item is not None:
            if self._get(last_item, "item_type") == "trip":
                compact = self._compact_location(
                    self._get(last_item, "end_location")
                )
                if compact:
                    return compact

                compact = self._compact_location(
                    self._get(last_item, "end_address")
                )
                if compact:
                    return compact
            else:
                compact = self._compact_location(
                    self._get(last_item, "location")
                )
                if compact:
                    return compact

                compact = self._compact_location(
                    self._get(last_item, "address")
                )
                if compact:
                    return compact

        return self._compact_location(
            self._get(journey, "end_address")
        )

    async def _route_summary(self, date_value: str) -> dict[str, Any]:
        if self.route_storage is None:
            return {
                "route_available": False,
                "route_count": 0,
                "route_trip_ids": [],
            }

        try:
            routes = await self.route_storage.async_load_routes_for_date(
                date_value
            )
        except (OSError, ValueError):
            routes = []

        trip_ids = [
            str(route.get("trip_id"))
            for route in routes
            if isinstance(route, dict) and route.get("trip_id")
        ]

        return {
            "route_available": bool(routes),
            "route_count": len(routes),
            "route_trip_ids": trip_ids,
        }

    async def _async_refresh(self) -> None:
        """Aggregate Journeys by day and expose the record day."""

        _LOGGER.debug("Top Day sensor read backend: sqlite")
        if self.database is None:
            _LOGGER.error("Top Day SQLite database is unavailable")
            journeys = []
        else:
            journeys = await self.database.load_top_day_journeys()
            _LOGGER.debug("Top Day sensor SQLite journeys loaded: %d", len(journeys))

        if not journeys:
            self._attr_native_value = None
            self._attributes = {}
            self._top_date = None
            return

        days: dict[str, dict[str, Any]] = {}

        for journey in journeys:
            items = self._items(journey)
            grouped: dict[str, list[Any]] = {}

            for item in items:
                date_value = _local_calendar_date(
                    self._get(item, "start_time")
                )
                if date_value:
                    grouped.setdefault(date_value, []).append(item)

            if not grouped:
                date_value = str(self._get(journey, "date", "")).strip()
                if not date_value:
                    continue
                grouped[date_value] = []

            for date_value, day_items in grouped.items():
                row = days.setdefault(
                    date_value,
                    {
                        "date": date_value,
                        "parts": [],
                        "distance_km": 0.0,
                        "total_duration_seconds": 0,
                        "driving_duration_seconds": 0,
                        "journey_count": 0,
                        "trip_count": 0,
                        "journey_ids": [],
                        "trip_ids": [],
                    },
                )

                journey_id = self._get(journey, "journey_id")
                if journey_id and journey_id not in row["journey_ids"]:
                    row["journey_ids"].append(journey_id)
                    row["journey_count"] += 1

                if not day_items:
                    row["distance_km"] += self._optional_number(
                        self._get(journey, "distance_km"), 3
                    )
                    row["total_duration_seconds"] += int(
                        self._get(journey, "total_duration_seconds", 0) or 0
                    )
                    row["driving_duration_seconds"] += int(
                        self._get(journey, "driving_duration_seconds", 0) or 0
                    )
                    row["trip_count"] += int(
                        self._get(journey, "trip_count", 0) or 0
                    )
                    row["trip_ids"].extend(
                        list(self._get(journey, "trip_ids", []) or [])
                    )
                    row["parts"].append(
                        {
                            "journey": journey,
                            "first_item": None,
                            "last_item": None,
                            "start_time": self._get(journey, "start_time"),
                            "end_time": self._get(journey, "end_time"),
                        }
                    )
                    continue

                day_items = sorted(
                    day_items,
                    key=lambda item: str(
                        self._get(item, "start_time", "") or ""
                    ),
                )
                first_item = day_items[0]
                last_item = day_items[-1]
                part_start = self._get(first_item, "start_time")
                part_end = self._get(last_item, "end_time")
                row["total_duration_seconds"] += _interval_seconds(
                    part_start, part_end
                )
                row["parts"].append(
                    {
                        "journey": journey,
                        "first_item": first_item,
                        "last_item": last_item,
                        "start_time": part_start,
                        "end_time": part_end,
                    }
                )

                for item in day_items:
                    item_type = (
                        self._get(item, "item_type")
                        or self._get(item, "type")
                    )
                    duration = int(
                        self._get(item, "duration_seconds", 0)
                        or _interval_seconds(
                            self._get(item, "start_time"),
                            self._get(item, "end_time"),
                        )
                    )
                    item_id = self._get(item, "item_id") or self._get(item, "id")

                    if item_type == "trip":
                        row["trip_count"] += 1
                        row["driving_duration_seconds"] += duration
                        row["distance_km"] += self._optional_number(
                            self._get(item, "distance_km"), 3
                        )
                        if item_id:
                            row["trip_ids"].append(item_id)

        if not days:
            self._attr_native_value = None
            self._attributes = {}
            self._top_date = None
            return

        top = max(
            days.values(),
            key=lambda row: (
                row["distance_km"],
                row["driving_duration_seconds"],
            ),
        )

        top_parts = sorted(
            top["parts"],
            key=lambda part: (
                str(part.get("start_time") or ""),
                str(
                    self._get(part.get("journey"), "journey_id", "") or ""
                ),
            ),
        )
        first_part = top_parts[0]
        last_part = top_parts[-1]

        distance_km = round(top["distance_km"], 1)

        route_summary = await self._route_summary(top["date"])

        self._top_date = top["date"]
        self._attr_native_value = distance_km

        self._attributes = {
            "date": top["date"],
            "distance_km": distance_km,
            "start_time": first_part.get("start_time"),
            "end_time": last_part.get("end_time"),
            "start_location": (
                self._compact_location(
                    self._get(first_part.get("first_item"), "start_location")
                )
                or self._compact_location(
                    self._get(first_part.get("first_item"), "start_address")
                )
                or self._journey_start_location(first_part["journey"])
            ),
            "end_location": (
                self._compact_location(
                    self._get(last_part.get("last_item"), "end_location")
                )
                or self._compact_location(
                    self._get(last_part.get("last_item"), "location")
                )
                or self._compact_location(
                    self._get(last_part.get("last_item"), "end_address")
                )
                or self._compact_location(
                    self._get(last_part.get("last_item"), "address")
                )
                or self._journey_end_location(last_part["journey"])
            ),
            "total_duration_seconds": top["total_duration_seconds"],
            "total_duration": format_duration(
                top["total_duration_seconds"]
            ),
            "driving_duration_seconds": top[
                "driving_duration_seconds"
            ],
            "driving_duration": format_duration(
                top["driving_duration_seconds"]
            ),
            "journey_count": top["journey_count"],
            "trip_count": top["trip_count"],
            "journey_ids": top["journey_ids"],
            "trip_ids": top["trip_ids"],
            **route_summary,
        }

    @property
    def available(self) -> bool:
        return self._top_date is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            key: value
            for key, value in self._attributes.items()
            if value is not None
        }

    @property
    def device_info(self):
        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogTopLocationsSensor(FordTriplogSensorBase):
    """Expose the most frequent trip departures and destinations."""

    _HOME_CODE = "__home__"
    _CLUSTER_RADIUS_M = 50.0
    _LOCATION_CACHE_TTL_S = 60.0
    _LOCATION_CACHE_MAX_ENTRIES = 2048

    _attr_translation_key = "top_locations"
    _attr_unique_id = "ford_triplog_top_locations"
    _attr_icon = "mdi:map-marker-multiple-outline"

    def __init__(
        self,
        coordinator,
        history,
        database,
        read_backend,
        translations,
    ) -> None:
        super().__init__(coordinator, history, translations)
        self.database = database
        self.read_backend = read_backend
        self._attributes: dict[str, Any] = {}

    @staticmethod
    def _distance_m(
        latitude_1: float,
        longitude_1: float,
        latitude_2: float,
        longitude_2: float,
    ) -> float:
        """Calculate distance between two coordinates in metres."""

        earth_radius_m = 6_371_000

        lat_1 = math.radians(latitude_1)
        lat_2 = math.radians(latitude_2)
        delta_lat = math.radians(latitude_2 - latitude_1)
        delta_lon = math.radians(longitude_2 - longitude_1)

        value = (
            math.sin(delta_lat / 2) ** 2
            + math.cos(lat_1)
            * math.cos(lat_2)
            * math.sin(delta_lon / 2) ** 2
        )

        return earth_radius_m * 2 * math.atan2(
            math.sqrt(value),
            math.sqrt(1 - value),
        )

    def _resolve_zone(
        self,
        latitude: Any,
        longitude: Any,
    ) -> tuple[str, str] | None:
        """Return stable zone key and display label for matching HA zone."""

        try:
            point_latitude = float(latitude)
            point_longitude = float(longitude)
        except (TypeError, ValueError):
            return None

        matching_zone = None
        matching_distance = None

        for state in self.hass.states.async_all("zone"):
            try:
                zone_latitude = float(state.attributes.get("latitude"))
                zone_longitude = float(state.attributes.get("longitude"))
                zone_radius = max(
                    0.0,
                    float(state.attributes.get("radius", 100)),
                )
            except (TypeError, ValueError):
                continue

            distance_m = self._distance_m(
                point_latitude,
                point_longitude,
                zone_latitude,
                zone_longitude,
            )

            if distance_m > zone_radius:
                continue

            if matching_distance is None or distance_m < matching_distance:
                matching_zone = state
                matching_distance = distance_m

        if matching_zone is None:
            return None

        if matching_zone.entity_id == "zone.home":
            return "zone:home", "Home"

        zone_name = str(
            matching_zone.attributes.get("friendly_name")
            or matching_zone.name
            or matching_zone.entity_id.split(".", 1)[-1]
        ).strip()

        if not zone_name:
            return None

        return f"zone:{matching_zone.entity_id}", zone_name

    def _is_home(
        self,
        latitude: Any,
        longitude: Any,
    ) -> bool:
        """Return whether coordinates resolve to zone.home."""

        zone = self._resolve_zone(latitude, longitude)
        return zone is not None and zone[0] == "zone:home"

    async def _async_resolve_known_location(
        self,
        latitude: Any,
        longitude: Any,
    ) -> tuple[str, str] | None:
        """Resolve a Home Assistant zone for one location.

        Results are cached on the shared coordinator so Top Locations and
        Top Routes can reuse the same endpoint resolution. Cache entries are
        short-lived to avoid keeping zone edits stale.
        """

        try:
            point_latitude = float(latitude)
            point_longitude = float(longitude)
        except (TypeError, ValueError):
            return None

        cache = getattr(
            self.coordinator,
            "_top_location_resolution_cache",
            None,
        )
        if not isinstance(cache, dict):
            cache = {}
            setattr(
                self.coordinator,
                "_top_location_resolution_cache",
                cache,
            )

        cache_key = (
            round(point_latitude, 5),
            round(point_longitude, 5),
        )
        now = time.monotonic()

        cached = cache.get(cache_key)
        if isinstance(cached, tuple) and len(cached) == 2:
            cached_at, cached_value = cached
            try:
                if now - float(cached_at) <= self._LOCATION_CACHE_TTL_S:
                    return cached_value
            except (TypeError, ValueError):
                pass
            cache.pop(cache_key, None)

        zone = self._resolve_zone(point_latitude, point_longitude)
        if zone is not None:
            zone_key, zone_label = zone
            result = (
                zone_key,
                self._HOME_CODE
                if zone_key == "zone:home"
                else zone_label,
            )
        else:
            result = None

        if len(cache) >= self._LOCATION_CACHE_MAX_ENTRIES:
            oldest_key = min(
                cache,
                key=lambda key: cache[key][0]
                if isinstance(cache[key], tuple)
                and len(cache[key]) == 2
                else 0,
            )
            cache.pop(oldest_key, None)

        cache[cache_key] = (now, result)
        return result

    @staticmethod
    def _compact_location(value: Any) -> str | None:
        """Return a stable compact location label from stored address data."""

        if value is None:
            return None

        if isinstance(value, dict):
            road = (
                value.get("road")
                or value.get("pedestrian")
                or value.get("path")
                or value.get("amenity")
                or value.get("name")
            )
            house = value.get("house_number")
            postcode = value.get("postcode")
            city = (
                value.get("city")
                or value.get("town")
                or value.get("village")
                or value.get("municipality")
            )

            street = " ".join(
                str(part).strip()
                for part in (road, house)
                if part
            ).strip()
            postal_city = " ".join(
                str(part).strip()
                for part in (postcode, city)
                if part
            ).strip()

            parts = [
                part
                for part in (street or None, postal_city or None)
                if part
            ]
            if parts:
                return ", ".join(parts)

            value = value.get("display_name") or value.get("display")

        text = str(value or "").strip()
        if not text or text.upper() == "UNKNOWN":
            return None

        parts = [part.strip() for part in text.split(",") if part.strip()]
        if len(parts) <= 2:
            return text

        postcode_index = next(
            (
                index
                for index, part in enumerate(parts)
                if part.isdigit() and 4 <= len(part) <= 5
            ),
            None,
        )

        if postcode_index is not None:
            postcode = parts[postcode_index]

            if len(parts) >= 3 and parts[0].isdigit():
                street = f"{parts[1]} {parts[0]}".strip()
                city = parts[2]
            else:
                street = parts[0]
                city = parts[1] if len(parts) > 1 else None

            postal_city = " ".join(
                part for part in (postcode, city) if part
            )
            return ", ".join(
                part for part in (street, postal_city) if part
            )

        return ", ".join(parts[:2])

    @staticmethod
    def _label_score(label: str) -> tuple[int, int]:
        """Prefer richer labels, especially addresses containing a house number."""

        has_house_number = bool(re.search(r"\\b\\d+[A-Za-z]?\\b", label))
        return (1 if has_house_number else 0, len(label))

    async def _add_location(
        self,
        rows: dict[str, dict[str, Any]],
        *,
        latitude: Any,
        longitude: Any,
        address: Any,
        distance_km: float,
    ) -> bool:
        """Add one location, clustering primarily by GPS proximity."""

        known_location = await self._async_resolve_known_location(
            latitude,
            longitude,
        )
        if known_location is not None:
            location_key, location_label = known_location
            row = rows.setdefault(
                location_key,
                {
                    "label": location_label,
                    "trips": 0,
                    "distance_km": 0.0,
                    "latitude": None,
                    "longitude": None,
                },
            )
            row["trips"] += 1
            row["distance_km"] += distance_km
            return True

        label = self._compact_location(address)

        try:
            point_latitude = float(latitude)
            point_longitude = float(longitude)
            has_coordinates = True
        except (TypeError, ValueError):
            point_latitude = None
            point_longitude = None
            has_coordinates = False

        if has_coordinates:
            matching_key = None
            matching_distance = None

            for key, row in rows.items():
                if key in (self._HOME_CODE, "zone:home"):

                    continue

                row_latitude = row.get("latitude")
                row_longitude = row.get("longitude")
                if row_latitude is None or row_longitude is None:
                    continue

                distance_m = self._distance_m(
                    point_latitude,
                    point_longitude,
                    float(row_latitude),
                    float(row_longitude),
                )
                if (
                    distance_m <= self._CLUSTER_RADIUS_M
                    and (
                        matching_distance is None
                        or distance_m < matching_distance
                    )
                ):
                    matching_key = key
                    matching_distance = distance_m

            if matching_key is None:
                matching_key = (
                    f"gps:{point_latitude:.6f},{point_longitude:.6f}"
                )
                rows[matching_key] = {
                    "label": label,
                    "trips": 0,
                    "distance_km": 0.0,
                    "latitude": point_latitude,
                    "longitude": point_longitude,
                    "coordinate_count": 0,
                }

            row = rows[matching_key]

            coordinate_count = int(row.get("coordinate_count") or 0)
            if coordinate_count <= 0:
                row["latitude"] = point_latitude
                row["longitude"] = point_longitude
                row["coordinate_count"] = 1
            else:
                new_count = coordinate_count + 1
                row["latitude"] = (
                    float(row["latitude"]) * coordinate_count
                    + point_latitude
                ) / new_count
                row["longitude"] = (
                    float(row["longitude"]) * coordinate_count
                    + point_longitude
                ) / new_count
                row["coordinate_count"] = new_count

            if label:
                current_label = row.get("label")
                if (
                    not current_label
                    or self._label_score(label)
                    > self._label_score(str(current_label))
                ):
                    row["label"] = label

            row["trips"] += 1
            row["distance_km"] += distance_km
            return True

        if not label:
            return False

        key = f"address:{label.casefold()}"
        row = rows.setdefault(
            key,
            {
                "label": label,
                "trips": 0,
                "distance_km": 0.0,
                "latitude": None,
                "longitude": None,
            },
        )
        row["trips"] += 1
        row["distance_km"] += distance_km
        return True

    def _display_label(self, value: str) -> str:
        """Return stable language-neutral labels for sensor attributes."""

        if value == self._HOME_CODE:
            return "Home"
        return value

    @staticmethod
    def _rank_rows(
        rows: dict[str, dict[str, Any]],
    ) -> list[dict[str, Any]]:
        """Return Top 5 rows ordered by trip count and then distance."""

        ranked = [
            row
            for row in rows.values()
            if row.get("label")
        ]
        ranked.sort(
            key=lambda row: (
                int(row.get("trips") or 0),
                float(row.get("distance_km") or 0),
                str(row.get("label") or ""),
            ),
            reverse=True,
        )
        return ranked[:5]

    async def async_update(self) -> None:
        """Aggregate departures and destinations from the selected backend."""

        total_started = time.perf_counter()
        load_started = time.perf_counter()

        if self.database is None:
            _LOGGER.error("Top Locations SQLite database is unavailable")
            trips = []
        else:
            trips = await self.database.load_top_location_trips()

        load_elapsed = time.perf_counter() - load_started

        valid_trips = [
            trip
            for trip in trips
            if isinstance(trip, dict)
            and trip.get("include_in_statistics", True)
        ]

        if not valid_trips:
            self._value = None
            self._attributes = {}
            _LOGGER.debug(
                "Top Locations finished: loaded=%d valid=0 load=%.3fs total=%.3fs",
                len(trips),
                load_elapsed,
                time.perf_counter() - total_started,
            )
            return

        aggregation_started = time.perf_counter()

        departures: dict[str, dict[str, Any]] = {}
        destinations: dict[str, dict[str, Any]] = {}
        evaluated_departures = 0
        evaluated_destinations = 0

        for trip in valid_trips:
            try:
                distance_km = max(
                    0.0,
                    float(trip.get("distance_km") or 0),
                )
            except (TypeError, ValueError):
                distance_km = 0.0

            if await self._add_location(
                departures,
                latitude=trip.get("start_latitude"),
                longitude=trip.get("start_longitude"),
                address=trip.get("start_address"),
                distance_km=distance_km,
            ):
                evaluated_departures += 1

            if await self._add_location(
                destinations,
                latitude=trip.get("end_latitude"),
                longitude=trip.get("end_longitude"),
                address=trip.get("end_address"),
                distance_km=distance_km,
            ):
                evaluated_destinations += 1

        aggregation_elapsed = time.perf_counter() - aggregation_started
        ranking_started = time.perf_counter()

        top_departures = self._rank_rows(departures)
        top_destinations = self._rank_rows(destinations)

        display_departures = [
            {
                "location": self._display_label(str(row["label"])),
                "trips": int(row["trips"]),
                "distance_km": round(float(row["distance_km"]), 1),
            }
            for row in top_departures
        ]
        display_destinations = [
            {
                "location": self._display_label(str(row["label"])),
                "trips": int(row["trips"]),
                "distance_km": round(float(row["distance_km"]), 1),
            }
            for row in top_destinations
        ]

        self._value = len(valid_trips)
        self._attributes = {
            "top_departures": display_departures,
            "top_destinations": display_destinations,
            "trip_count": len(valid_trips),
            "evaluated_departures": evaluated_departures,
            "evaluated_destinations": evaluated_destinations,
        }

        ranking_elapsed = time.perf_counter() - ranking_started
        _LOGGER.debug(
            "Top Locations finished: loaded=%d valid=%d load=%.3fs "
            "aggregation=%.3fs ranking=%.3fs total=%.3fs",
            len(trips),
            len(valid_trips),
            load_elapsed,
            aggregation_elapsed,
            ranking_elapsed,
            time.perf_counter() - total_started,
        )

    def update_values(self, statistics, last_trip):
        pass

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._attributes


class FordTriplogTopRoutesSensor(FordTriplogTopLocationsSensor):
    """Expose the most frequently driven directed routes."""

    _attr_translation_key = "top_routes"
    _attr_unique_id = "ford_triplog_top_routes"
    _attr_icon = "mdi:routes"

    def __init__(
        self,
        coordinator,
        history,
        database,
        read_backend,
        translations,
    ) -> None:
        super().__init__(
            coordinator,
            history,
            database,
            read_backend,
            translations,
        )
        self._attributes: dict[str, Any] = {}

    async def _cluster_endpoint(
        self,
        clusters: dict[str, dict[str, Any]],
        *,
        latitude: Any,
        longitude: Any,
        address: Any,
    ) -> tuple[str, str] | None:
        """Resolve one route endpoint using the Top Locations clustering rules."""

        known_location = await self._async_resolve_known_location(
            latitude,
            longitude,
        )
        if known_location is not None:
            location_key, location_label = known_location
            return (
                location_key,
                "Home"
                if location_key == "zone:home"
                else location_label,
            )

        label = self._compact_location(address)

        try:
            point_latitude = float(latitude)
            point_longitude = float(longitude)
            has_coordinates = True
        except (TypeError, ValueError):
            point_latitude = None
            point_longitude = None
            has_coordinates = False

        if has_coordinates:
            matching_key = None
            matching_distance = None

            for key, row in clusters.items():
                if key in (self._HOME_CODE, "zone:home"):

                    continue

                row_latitude = row.get("latitude")
                row_longitude = row.get("longitude")
                if row_latitude is None or row_longitude is None:
                    continue

                distance_m = self._distance_m(
                    point_latitude,
                    point_longitude,
                    float(row_latitude),
                    float(row_longitude),
                )

                if (
                    distance_m <= self._CLUSTER_RADIUS_M
                    and (
                        matching_distance is None
                        or distance_m < matching_distance
                    )
                ):
                    matching_key = key
                    matching_distance = distance_m

            if matching_key is None:
                matching_key = (
                    f"gps:{point_latitude:.6f},{point_longitude:.6f}"
                )
                clusters[matching_key] = {
                    "label": label,
                    "latitude": point_latitude,
                    "longitude": point_longitude,
                    "coordinate_count": 1,
                }
            else:
                row = clusters[matching_key]
                coordinate_count = int(row.get("coordinate_count") or 1)
                new_count = coordinate_count + 1
                row["latitude"] = (
                    float(row["latitude"]) * coordinate_count
                    + point_latitude
                ) / new_count
                row["longitude"] = (
                    float(row["longitude"]) * coordinate_count
                    + point_longitude
                ) / new_count
                row["coordinate_count"] = new_count

                if label:
                    current_label = row.get("label")
                    if (
                        not current_label
                        or self._label_score(label)
                        > self._label_score(str(current_label))
                    ):
                        row["label"] = label

            row = clusters[matching_key]
            if label:
                current_label = row.get("label")
                if (
                    not current_label
                    or self._label_score(label)
                    > self._label_score(str(current_label))
                ):
                    row["label"] = label

            display_label = row.get("label")
            if not display_label:
                return None

            return matching_key, str(display_label)

        if not label:
            return None

        key = f"address:{label.casefold()}"
        clusters.setdefault(
            key,
            {
                "label": label,
                "latitude": None,
                "longitude": None,
            },
        )
        return key, label

    async def async_update(self) -> None:
        """Aggregate the Top 5 directed routes from archived trips."""

        total_started = time.perf_counter()
        load_started = time.perf_counter()

        if self.database is None:
            _LOGGER.error("Top Routes SQLite database is unavailable")
            trips = []
        else:
            trips = await self.database.load_top_route_trips()

        load_elapsed = time.perf_counter() - load_started

        valid_trips = [
            trip
            for trip in trips
            if isinstance(trip, dict)
            and trip.get("include_in_statistics", True)
        ]

        if not valid_trips:
            self._value = None
            self._attributes = {}
            _LOGGER.debug(
                "Top Routes finished: loaded=%d valid=0 load=%.3fs total=%.3fs",
                len(trips),
                load_elapsed,
                time.perf_counter() - total_started,
            )
            return

        aggregation_started = time.perf_counter()

        endpoint_clusters: dict[str, dict[str, Any]] = {}
        routes: dict[tuple[str, str], dict[str, Any]] = {}
        evaluated_routes = 0

        for trip in valid_trips:
            start = await self._cluster_endpoint(
                endpoint_clusters,
                latitude=trip.get("start_latitude"),
                longitude=trip.get("start_longitude"),
                address=trip.get("start_address"),
            )
            end = await self._cluster_endpoint(
                endpoint_clusters,
                latitude=trip.get("end_latitude"),
                longitude=trip.get("end_longitude"),
                address=trip.get("end_address"),
            )

            if start is None or end is None:
                continue

            start_key, start_label = start
            end_key, end_label = end

            if start_key == end_key:
                continue

            try:
                distance_km = float(trip.get("distance_km"))
            except (TypeError, ValueError):
                distance_km = None

            route_key = (start_key, end_key)
            row = routes.setdefault(
                route_key,
                {
                    "start": start_label,
                    "destination": end_label,
                    "trips": 0,
                    "distance_sum_km": 0.0,
                    "distance_count": 0,
                },
            )

            row["start"] = (
                "Home"
                if start_key == "zone:home"
                else str(endpoint_clusters.get(start_key, {}).get("label") or start_label)
            )
            row["destination"] = (
                "Home"
                if end_key == "zone:home"
                else str(endpoint_clusters.get(end_key, {}).get("label") or end_label)
            )

            row["trips"] += 1

            if distance_km is not None and distance_km >= 0:
                row["distance_sum_km"] += distance_km
                row["distance_count"] += 1

            evaluated_routes += 1

        aggregation_elapsed = time.perf_counter() - aggregation_started
        ranking_started = time.perf_counter()

        ranked = sorted(
            routes.values(),
            key=lambda row: (
                int(row.get("trips") or 0),
                int(row.get("distance_count") or 0),
                float(row.get("distance_sum_km") or 0),
            ),
            reverse=True,
        )[:5]

        top_routes = []
        for row in ranked:
            distance_count = int(row["distance_count"])

            average_distance = (
                round(float(row["distance_sum_km"]) / distance_count, 1)
                if distance_count
                else None
            )

            top_routes.append(
                {
                    "start": row["start"],
                    "destination": row["destination"],
                    "trips": int(row["trips"]),
                    "average_distance_km": average_distance,
                }
            )

        self._value = len(valid_trips)
        self._attributes = {
            "top_routes": top_routes,
            "trip_count": len(valid_trips),
            "evaluated_routes": evaluated_routes,
        }

        ranking_elapsed = time.perf_counter() - ranking_started
        _LOGGER.debug(
            "Top Routes finished: loaded=%d valid=%d load=%.3fs "
            "aggregation=%.3fs ranking=%.3fs total=%.3fs",
            len(trips),
            len(valid_trips),
            load_elapsed,
            aggregation_elapsed,
            ranking_elapsed,
            time.perf_counter() - total_started,
        )

    def update_values(self, statistics, last_trip):
        pass

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._attributes


class FordTriplogTopJourneySensor(SensorEntity):
    """Expose the longest archived completed Journey."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "top_journey"
    _attr_unique_id = "ford_triplog_top_journey"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:trophy-variant-outline"

    def __init__(
        self,
        storage: FordTriplogJourneyStorage | None,
        database,
        read_backend,
        translations: dict[str, str],
    ) -> None:
        self.storage = storage
        self.database = database
        self.read_backend = read_backend
        self.translations = translations
        self._journey = None
        self._attr_native_value = None
        self._attributes: dict[str, Any] = {}

    async def async_added_to_hass(self) -> None:
        """Load the record and refresh it when Journey data changes."""

        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_JOURNEY_UPDATED,
                self._handle_journey_update,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_VEHICLE_CONTEXT_UPDATED,
                self._handle_journey_update,
            )
        )
        await self._async_refresh()

    @callback
    def _handle_journey_update(self, *_args: Any) -> None:
        """Schedule a refresh after Journey data changes."""

        self.hass.async_create_task(self._async_refresh_and_write())

    async def _async_refresh_and_write(self) -> None:
        """Refresh Top Journey and write the entity state."""

        await self._async_refresh()
        self.async_write_ha_state()

    @staticmethod
    def _short_address(value: Any) -> str | None:
        """Return a compact display address."""

        if value is None:
            return None

        if isinstance(value, dict):
            return format_address_short(value) or None

        text = str(value).strip()
        if not text:
            return None

        parts = [part.strip() for part in text.split(",") if part.strip()]
        if len(parts) <= 3:
            return text

        postal_index = next(
            (
                index
                for index, part in enumerate(parts)
                if any(char.isdigit() for char in part)
                and 3 <= len(part) <= 12
            ),
            None,
        )

        if postal_index is not None and postal_index > 0:
            street_or_poi = parts[0]
            city = parts[1] if len(parts) > 1 else None
            postal = parts[postal_index]

            compact = [street_or_poi]
            if postal:
                compact.append(postal)
            if city and city != postal:
                compact.append(city)

            return ", ".join(compact)

        return ", ".join(parts[:3])

    @staticmethod
    def _optional_number(
        value: Any,
        digits: int = 1,
    ) -> float | None:
        """Return a rounded optional number."""

        if value is None:
            return None

        try:
            return round(float(value), digits)
        except (TypeError, ValueError):
            return None

    async def _async_refresh(self) -> None:
        """Find and expose the longest archived Journey."""

        if self.database is None:
            _LOGGER.error("Top Journey SQLite database is unavailable")
            journey = None
        else:
            journey = await self.database.load_top_journey()

        if journey is None:
            self._journey = None
            self._attr_native_value = None
            self._attributes = {}
            return

        if isinstance(journey, dict):
            def get_value(key: str, default: Any = None) -> Any:
                return journey.get(key, default)

            items = journey.get("items") or []
            distance_km = self._optional_number(
                get_value("distance_km"),
                1,
            ) or 0.0
            journey_id = get_value("journey_id")
            date = get_value("date")
            start_time = get_value("start_time")
            end_time = get_value("end_time")
            start_address = get_value("start_address")
            end_address = get_value("end_address")
            trip_count = get_value("trip_count")
            total_duration_seconds = int(
                get_value("total_duration_seconds", 0) or 0
            )
            driving_duration_seconds = int(
                get_value("driving_duration_seconds", 0) or 0
            )
        else:
            items = list(journey.items)
            distance_km = round(
                float(journey.distance_km or 0),
                1,
            )
            journey_id = journey.journey_id
            date = journey.date
            start_time = journey.start_time
            end_time = journey.end_time
            start_address = journey.start_address
            end_address = journey.end_address
            trip_count = journey.trip_count
            total_duration_seconds = int(
                journey.total_duration_seconds or 0
            )
            driving_duration_seconds = int(
                journey.driving_duration_seconds or 0
            )

        if distance_km <= 0:
            self._journey = None
            self._attr_native_value = None
            self._attributes = {}
            return

        first_item = items[0] if items else None
        last_item = items[-1] if items else None

        def item_value(item: Any, key: str) -> Any:
            if isinstance(item, dict):
                return item.get(key)
            return getattr(item, key, None)

        start_location = (
            item_value(first_item, "start_location")
            if item_value(first_item, "type") == "trip"
            or item_value(first_item, "item_type") == "trip"
            else None
        ) or self._short_address(start_address)

        if (
            last_item is not None
            and (
                item_value(last_item, "type") == "trip"
                or item_value(last_item, "item_type") == "trip"
            )
        ):
            end_location = (
                item_value(last_item, "end_location")
                or self._short_address(
                    item_value(last_item, "end_address")
                )
                or self._short_address(end_address)
            )
        elif last_item is not None:
            end_location = (
                item_value(last_item, "location")
                or self._short_address(
                    item_value(last_item, "address")
                )
                or self._short_address(end_address)
            )
        else:
            end_location = self._short_address(end_address)

        self._journey = journey
        self._attr_native_value = distance_km

        attributes = {
            "journey_id": journey_id,
            "date": date,
            "distance_km": distance_km,
            "start_time": start_time,
            "end_time": end_time,
            "start_location": start_location,
            "end_location": end_location,
            "total_duration_seconds": total_duration_seconds,
            "total_duration": format_duration(
                total_duration_seconds
            ),
            "driving_duration_seconds": driving_duration_seconds,
            "driving_duration": format_duration(
                driving_duration_seconds
            ),
            "trip_count": trip_count,
        }

        self._attributes = {
            key: value
            for key, value in attributes.items()
            if value is not None
        }

    @property
    def available(self) -> bool:
        """Return whether Top Journey data is available."""

        return self._journey is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return dashboard-ready Top Journey details."""

        return self._attributes

    @property
    def device_info(self):
        """Return device information."""

        return {
            "identifiers": {(DOMAIN, DOMAIN)},
            "name": NAME,
            "manufacturer": "Ford",
            "model": "Triplog",
            "sw_version": VERSION,
        }


class FordTriplogTopTripSensor(FordTriplogSensorBase):
    """Expose the longest recorded trip as one compact statistics sensor."""

    _attr_translation_key = "top_trip"
    _attr_unique_id = "ford_triplog_top_trip"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:trophy-outline"

    def __init__(
        self,
        coordinator,
        history,
        database,
        read_backend,
        translations,
    ) -> None:
        super().__init__(coordinator, history, translations)
        self.database = database
        self.read_backend = read_backend
        self._top_trip: dict[str, Any] | None = None
        self._statistics_initialized = False

    async def async_update(self) -> None:
        """Load Top Trip from the selected backend."""

        if self.database is None:
            _LOGGER.error("Top Trip SQLite database is unavailable")
            self._top_trip = None
        else:
            self._top_trip = await self.database.load_top_trip()

        if not self._top_trip:
            self._value = None
            return

        try:
            self._value = round(float(self._top_trip.get("distance_km")), 1)
        except (TypeError, ValueError):
            self._value = None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return dashboard-ready details of the longest trip."""

        if not self._top_trip:
            return {}

        trip = self._top_trip
        duration_seconds = int(trip.get("duration_seconds") or 0)

        start_address = format_address_short(trip.get("start_address"))
        end_address = format_address_short(trip.get("end_address"))

        attributes = {
            "trip_id": trip.get("trip_id"),
            "distance_km": trip.get("distance_km"),
            "duration_seconds": duration_seconds,
            "duration": format_duration(duration_seconds),
            "start_time": trip.get("start_time"),
            "end_time": trip.get("end_time"),
            "start_location": start_address,
            "end_location": end_address,
        }

        return {
            key: value
            for key, value in attributes.items()
            if value is not None
        }


class FordTriplogTripCountSensor(FordTriplogSensorBase):
    _attr_translation_key = "trip_count"
    _attr_unique_id = "ford_triplog_trip_count"
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = ICON_TRIP_COUNT

    def __init__(
        self,
        coordinator,
        history,
        translations,
        read_backend,
    ) -> None:
        super().__init__(coordinator, history, translations)
        self.read_backend = read_backend

    def update_values(self, statistics, last_trip):
        self._value = statistics.get("trip_count", 0)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "read_backend": self.read_backend,
        }


class FordTriplogDistanceSensor(FordTriplogSensorBase):
    _attr_translation_key = "total_distance"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_unique_id = "ford_triplog_total_distance"
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_suggested_display_precision = 1
    _attr_icon = ICON_DISTANCE

    def update_values(self, statistics, last_trip):
        self._value = statistics.get("total_distance_km", 0)


class FordTriplogDurationSensor(FordTriplogSensorBase):
    _attr_translation_key = "total_duration"
    _attr_device_class = SensorDeviceClass.DURATION
    _attr_unique_id = "ford_triplog_total_duration"
    _attr_native_unit_of_measurement = UnitOfTime.SECONDS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_suggested_display_precision = 0
    _attr_icon = ICON_DURATION

    def update_values(self, statistics, last_trip):
        self._value = statistics.get("total_duration_seconds", 0)
       
class FordTriplogDurationFormattedSensor(FordTriplogSensorBase):
    """Formatted total driving time."""

    _attr_translation_key = "total_driving_time"
    _attr_unique_id = "ford_triplog_total_duration_formatted"
    _attr_icon = ICON_DRIVING_TIME

    def update_values(self, statistics, last_trip):
        self._value = format_duration(
            statistics.get("total_duration_seconds")
        )


class FordTriplogLastDistanceSensor(FordTriplogSensorBase):
    _attr_translation_key = "last_distance"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_unique_id = "ford_triplog_last_trip_distance"
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:map-marker-distance"

    def update_values(self, statistics, last_trip):
        self._value = last_trip.get("distance_km") if last_trip else None

class FordTriplogLastAverageSpeedSensor(FordTriplogSensorBase):
    """Average speed of the last trip."""

    _attr_translation_key = "last_average_speed"
    _attr_device_class = SensorDeviceClass.SPEED
    _attr_unique_id = "ford_triplog_last_trip_average_speed"
    _attr_native_unit_of_measurement = UnitOfSpeed.KILOMETERS_PER_HOUR
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:speedometer-medium"

    def update_values(self, statistics, last_trip):
        self._value = (
            last_trip.get("average_speed_kmh")
            if last_trip
            else None
        )

class FordTriplogLastDurationSensor(FordTriplogSensorBase):
    _attr_translation_key = "last_duration"
    _attr_device_class = SensorDeviceClass.DURATION
    _attr_unique_id = "ford_triplog_last_trip_duration"
    _attr_native_unit_of_measurement = UnitOfTime.SECONDS
    _attr_suggested_display_precision = 0
    _attr_icon = "mdi:clock-outline"

    def update_values(self, statistics, last_trip):
        self._value = last_trip.get("duration_seconds") if last_trip else None

class FordTriplogLastDurationFormattedSensor(FordTriplogSensorBase):
    """Formatted duration of the last trip."""

    _attr_translation_key = "last_driving_time"
    _attr_unique_id = "ford_triplog_last_trip_duration_formatted"
    _attr_icon = "mdi:clock-time-eight-outline"

    def update_values(self, statistics, last_trip):
        self._value = format_duration(
            last_trip.get("duration_seconds")
            if last_trip
            else None
        )

class FordTriplogLastStartAddressSensor(FordTriplogSensorBase):
    _attr_translation_key = "last_start_address"
    _attr_unique_id = "ford_triplog_last_trip_start_address"
    _attr_icon = ICON_START

    def update_values(self, statistics, last_trip):
        self._value = format_address_short(
            last_trip.get("start_address")
            if last_trip
            else None
        )

class FordTriplogLastEndAddressSensor(FordTriplogSensorBase):
    _attr_translation_key = "last_destination"
    _attr_unique_id = "ford_triplog_last_trip_end_address"
    _attr_icon = ICON_DESTINATION

    def update_values(self, statistics, last_trip):
        self._value = format_address_short(
            last_trip.get("end_address")
            if last_trip
            else None
        )

class FordTriplogLastStartTimeSensor(FordTriplogSensorBase):
    """Formatted start time of the last trip."""

    _attr_translation_key = "last_start_time"
    _attr_unique_id = "ford_triplog_last_trip_start_time"
    _attr_icon = ICON_START_TIME

    def update_values(self, statistics, last_trip):
        self._value = format_datetime(
            last_trip.get("start_time")
            if last_trip
            else None,
            self.translations["today"],
            self.translations["yesterday"],
        )


class FordTriplogLastEndTimeSensor(FordTriplogSensorBase):
    """Formatted end time of the last trip."""

    _attr_translation_key = "last_end_time"
    _attr_unique_id = "ford_triplog_last_trip_end_time"
    _attr_icon = ICON_END_TIME

    def update_values(self, statistics, last_trip):
        self._value = format_datetime(
            last_trip.get("end_time")
            if last_trip
            else None,
            self.translations["today"],
            self.translations["yesterday"],
        )
        
class FordTriplogDrivingMonthlyStatisticsSensor(FordTriplogSensorBase):
    """Current-month driving statistics with rolling monthly/yearly summaries."""

    _attr_translation_key = "driving_monthly_statistics"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_unique_id = "ford_triplog_driving_monthly_statistics"
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.TOTAL
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:car-clock"

    def __init__(self, coordinator, history, journey_storage, translations) -> None:
        super().__init__(coordinator, history, translations)
        self.journey_storage = journey_storage
        self._attributes: dict[str, Any] = {}

    @staticmethod
    def _optional_float(value: Any) -> float | None:
        try:
            return float(value) if value is not None else None
        except (TypeError, ValueError):
            return None

    @staticmethod
    def _optional_int(value: Any) -> int:
        try:
            return int(value) if value is not None else 0
        except (TypeError, ValueError):
            return 0

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_TRIP_UPDATED,
                self._handle_driving_data_updated,
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                SIGNAL_LAST_JOURNEY_UPDATED,
                self._handle_driving_data_updated,
            )
        )

    def _handle_driving_data_updated(self, *_args: Any) -> None:
        self.hass.add_job(self._async_refresh_from_driving_update)

    async def _async_refresh_from_driving_update(self) -> None:
        await self.async_update()
        self.async_write_ha_state()

    async def async_update(self) -> None:
        trips = await self.history.get_all_trips()
        journeys = (
            await self.journey_storage.get_all_journeys()
            if self.journey_storage is not None
            else []
        )

        now = dt_util.now()
        current_month_key = now.strftime("%Y-%m")

        def empty_period() -> dict[str, float | int]:
            return {
                "distance": 0.0,
                "trip_count": 0,
                "journey_count": 0,
                "duration_seconds": 0,
            }

        def month_key_offset(offset: int) -> str:
            month_index = now.year * 12 + (now.month - 1) + offset
            year, month_zero = divmod(month_index, 12)
            return f"{year:04d}-{month_zero + 1:02d}"

        month_keys = [month_key_offset(offset) for offset in range(-11, 1)]
        monthly_periods = {key: empty_period() for key in month_keys}
        yearly_keys = [str(now.year - 1), str(now.year - 2)]
        yearly_periods = {key: empty_period() for key in yearly_keys}

        def parse_local_date(value: Any) -> datetime | None:
            if not value:
                return None
            try:
                parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
                return dt_util.as_local(parsed)
            except (TypeError, ValueError):
                return None

        def add_trip(period: dict[str, float | int], trip: dict[str, Any]) -> None:
            distance = max(0.0, self._optional_float(trip.get("distance_km")) or 0.0)
            duration = max(0, self._optional_int(trip.get("duration_seconds")))

            period["distance"] = float(period["distance"]) + distance
            period["trip_count"] = int(period["trip_count"]) + 1
            period["duration_seconds"] = int(period["duration_seconds"]) + duration

        for trip in trips:
            if not isinstance(trip, dict):
                continue
            local_start = parse_local_date(trip.get("start_time"))
            if local_start is None:
                continue
            month_key = local_start.strftime("%Y-%m")
            year_key = local_start.strftime("%Y")
            if month_key in monthly_periods:
                add_trip(monthly_periods[month_key], trip)
            if year_key in yearly_periods:
                add_trip(yearly_periods[year_key], trip)

        # Journey count is intentionally derived from archived journeys only;
        # incomplete/current-day single-trip journeys are therefore not counted.
        for journey in journeys:
            start_value = getattr(journey, "start_time", None)
            local_start = parse_local_date(start_value)
            if local_start is None:
                continue
            month_key = local_start.strftime("%Y-%m")
            year_key = local_start.strftime("%Y")
            if month_key in monthly_periods:
                monthly_periods[month_key]["journey_count"] = (
                    int(monthly_periods[month_key]["journey_count"]) + 1
                )
            if year_key in yearly_periods:
                yearly_periods[year_key]["journey_count"] = (
                    int(yearly_periods[year_key]["journey_count"]) + 1
                )

        def serialize_period(period: dict[str, float | int]) -> dict[str, Any]:
            distance = float(period["distance"])
            return {
                "distance_km": round(distance, 1),
                "trip_count": int(period["trip_count"]),
                "journey_count": int(period["journey_count"]),
                "driving_duration_seconds": int(period["duration_seconds"]),
            }

        monthly_breakdown = {
            key: serialize_period(monthly_periods[key]) for key in month_keys
        }
        yearly_summary = {
            key: serialize_period(yearly_periods[key]) for key in yearly_keys
        }

        current = monthly_breakdown[current_month_key]
        self._value = current["distance_km"]
        self._attributes = {
            "month": current_month_key,
            "distance_month_km": current["distance_km"],
            "trip_count_month": current["trip_count"],
            "journey_count_month": current["journey_count"],
            "driving_duration_month_seconds": current["driving_duration_seconds"],
            "monthly_breakdown": monthly_breakdown,
            "yearly_summary": yearly_summary,
        }

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._attributes


class FordTriplogAverageTripDistanceSensor(FordTriplogSensorBase):
    """Average trip distance."""

    _attr_translation_key = "average_trip_distance"
    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_unique_id = "ford_triplog_average_trip_distance"
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1
    _attr_icon = "mdi:map-marker-distance"

    def update_values(self, statistics, last_trip):
        self._value = (
            statistics.get("average_trip_distance_km")
            if statistics
            else None
        )

class FordTriplogAverageTripDurationSensor(FordTriplogSensorBase):
    """Average trip duration."""

    _attr_translation_key = "average_trip_duration"
    _attr_unique_id = "ford_triplog_average_trip_duration"
    _attr_icon = "mdi:clock-outline"

    def update_values(self, statistics, last_trip):
        seconds = (
            statistics.get("average_trip_duration_seconds")
            if statistics
            else None
        )

        self._value = format_duration(seconds)

