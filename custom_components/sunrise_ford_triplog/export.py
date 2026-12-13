"""
Sunrise Ford Triplog

CSV export helpers.
"""

from __future__ import annotations

import csv
import functools
import json
from datetime import date, datetime
from pathlib import Path
from typing import Any

from aiohttp import web

from homeassistant.core import HomeAssistant
from homeassistant.components.http import HomeAssistantView
from homeassistant.util import dt as dt_util

from .route_export import route_geojson, route_gpx
from .const import DOMAIN
from .storage import FordTriplogStorage


TRIP_EXPORT_FIELDS = (
    "trip_id",
    "start_time",
    "end_time",
    "distance_km",
    "duration_seconds",
    "start_location",
    "end_location",
    "start_address",
    "end_address",
    "start_latitude",
    "start_longitude",
    "end_latitude",
    "end_longitude",
)



JOURNEY_EXPORT_FIELDS = (
    "journey_id",
    "date",
    "start_time",
    "end_time",
    "start_address",
    "end_address",
    "start_latitude",
    "start_longitude",
    "end_latitude",
    "end_longitude",
    "trip_count",
    "distance_km",
    "driving_duration_seconds",
    "total_duration_seconds",
    "trip_ids",
)


MONTHLY_DRIVING_EXPORT_FIELDS = (
    "month",
    "distance_km",
    "trip_count",
    "journey_count",
    "driving_duration_seconds",
    "driving_duration_hours",
)





def _parse_local_date(value: Any) -> date | None:
    if not value:
        return None
    try:
        timestamp = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None
    if timestamp.tzinfo is None:
        timestamp = timestamp.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    return dt_util.as_local(timestamp).date()


def _normalize_filter_date(value: Any) -> date | None:
    """Normalize config-flow date values before export comparisons."""
    if value is None or value == "":
        return None
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if isinstance(value, str):
        text = value.strip()
        if not text:
            return None
        try:
            return date.fromisoformat(text)
        except ValueError as error:
            raise ValueError(f"Invalid export date: {value!r}") from error
    raise ValueError(f"Unsupported export date type: {type(value).__name__}")


def _address_text(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, str):
        return value
    if isinstance(value, dict):
        for key in ("display", "display_name", "formatted"):
            text = value.get(key)
            if text:
                return str(text)
        parts = [
            value.get("road") or value.get("street"),
            value.get("house_number"),
            value.get("postcode"),
            value.get("city")
            or value.get("town")
            or value.get("village")
            or value.get("municipality"),
            value.get("country"),
        ]
        return ", ".join(str(part).strip() for part in parts if part not in (None, ""))
    return str(value)


def _csv_value(value: Any) -> Any:
    if value is None:
        return ""
    if isinstance(value, bool):
        return "1" if value else "0"
    if isinstance(value, (int, float)):
        return value
    return str(value)



def _duration_seconds(start_time: Any, end_time: Any) -> int | None:
    """Return duration in whole seconds for two timestamps."""

    if not start_time or not end_time:
        return None

    try:
        start = datetime.fromisoformat(str(start_time).replace("Z", "+00:00"))
        end = datetime.fromisoformat(str(end_time).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None

    if start.tzinfo is None:
        start = start.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    if end.tzinfo is None:
        end = end.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)

    return max(0, int((end - start).total_seconds()))


def _trip_row(trip: dict[str, Any]) -> dict[str, Any]:
    return {
        "trip_id": _csv_value(trip.get("trip_id")),
        "start_time": _csv_value(trip.get("start_time")),
        "end_time": _csv_value(trip.get("end_time")),
        "distance_km": _csv_value(trip.get("distance_km")),
        "duration_seconds": _csv_value(trip.get("duration_seconds")),
        "start_location": _csv_value(trip.get("start_location")),
        "end_location": _csv_value(trip.get("end_location")),
        "start_address": _address_text(trip.get("start_address")),
        "end_address": _address_text(trip.get("end_address")),
        "start_latitude": _csv_value(trip.get("start_latitude")),
        "start_longitude": _csv_value(trip.get("start_longitude")),
        "end_latitude": _csv_value(trip.get("end_latitude")),
        "end_longitude": _csv_value(trip.get("end_longitude")),
    }



def _journey_row(journey: Any) -> dict[str, Any]:
    """Return one stable CSV row from one archived Journey."""

    data = (
        journey.to_dict()
        if hasattr(journey, "to_dict")
        else dict(journey)
        if isinstance(journey, dict)
        else {}
    )

    return {
        "journey_id": _csv_value(data.get("journey_id")),
        "date": _csv_value(data.get("date")),
        "start_time": _csv_value(data.get("start_time")),
        "end_time": _csv_value(data.get("end_time")),
        "start_address": _address_text(data.get("start_address")),
        "end_address": _address_text(data.get("end_address")),
        "start_latitude": _csv_value(data.get("start_latitude")),
        "start_longitude": _csv_value(data.get("start_longitude")),
        "end_latitude": _csv_value(data.get("end_latitude")),
        "end_longitude": _csv_value(data.get("end_longitude")),
        "trip_count": _csv_value(data.get("trip_count")),
        "distance_km": _csv_value(data.get("distance_km")),
        "driving_duration_seconds": _csv_value(
            data.get("driving_duration_seconds")
        ),
        "total_duration_seconds": _csv_value(
            data.get("total_duration_seconds")
        ),
        "trip_ids": ",".join(
            str(value) for value in (data.get("trip_ids") or [])
        ),
    }



class FordTriplogExportView(HomeAssistantView):
    """Authenticated HTTP view for downloading generated export files."""

    url = "/api/sunrise_ford_triplog/exports/{filename}"
    name = "api:sunrise_ford_triplog:export"
    requires_auth = True

    async def get(
        self,
        request: web.Request,
        filename: str,
    ) -> web.StreamResponse:
        """Return one generated CSV export as an attachment."""

        hass: HomeAssistant = request.app["hass"]
        safe_name = Path(str(filename)).name

        if safe_name != filename or Path(safe_name).suffix.lower() not in (".csv", ".gpx", ".geojson"):
            raise web.HTTPNotFound()

        export_directory = Path(
            hass.config.path(
                DOMAIN,
                "export",
            )
        ).resolve()
        path = (export_directory / safe_name).resolve()

        try:
            path.relative_to(export_directory)
        except ValueError as error:
            raise web.HTTPNotFound() from error

        if not await hass.async_add_executor_job(path.is_file):
            raise web.HTTPNotFound()

        response = web.FileResponse(path)
        response.headers["Content-Disposition"] = (
            f'attachment; filename="{safe_name.replace(chr(34), "")}"'
        )
        response.headers["Content-Type"] = {".csv": "text/csv", ".gpx": "application/gpx+xml", ".geojson": "application/geo+json"}[path.suffix.lower()] + "; charset=utf-8"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Cache-Control"] = "private, no-store"
        return response


class FordTriplogExporter:
    def __init__(self, hass: HomeAssistant, storage: FordTriplogStorage) -> None:
        self.hass = hass
        self.storage = storage
        self.export_path = Path(hass.config.path(DOMAIN, "export"))

        domain_data = hass.data.setdefault(DOMAIN, {})
        if not domain_data.get("export_view_registered"):
            hass.http.register_view(FordTriplogExportView())
            domain_data["export_view_registered"] = True

    async def async_export_routes(self, route_storage: Any, *, scope: str = "day", identifier: str = "", format: str = "gpx", geometry: str = "raw", journey_storage: Any = None) -> dict[str, Any]:
        """Export vehicle-scoped stored routes; no database modifications."""
        if scope not in ("trip", "journey", "day") or format not in ("gpx", "geojson") or geometry not in ("raw", "osrm"):
            raise ValueError("Unsupported route export options")
        identifier = identifier.strip()
        if not identifier:
            raise ValueError("Trip ID, Journey ID or date required")
        if scope == "trip":
            routes = await route_storage.async_load_routes_for_trip_ids([identifier])
        elif scope == "day":
            try:
                selected = date.fromisoformat(identifier)
            except ValueError:
                try:
                    selected = datetime.strptime(identifier, "%d.%m.%Y").date()
                except ValueError as exc:
                    raise ValueError(f"Unsupported route export date: {identifier!r}") from exc
            routes = await route_storage.async_load_routes_for_date(selected)
        else:
            if journey_storage is None:
                raise ValueError("Journey storage unavailable")
            journeys = await journey_storage.get_all_journeys()
            journey = next((data for j in journeys if isinstance(data := (j.to_dict() if hasattr(j, "to_dict") else j), dict) and str(data.get("journey_id")) == identifier), None)
            if journey is None:
                raise ValueError("Journey not found")
            ids = journey.get("trip_ids") or []
            if not isinstance(ids, list):
                raise ValueError("Journey trip_ids invalid")
            routes = await route_storage.async_load_routes_for_trip_ids([str(i) for i in ids])
        routes = sorted(routes, key=lambda r: str(r.get("start_time") or r.get("trip_id") or ""))
        content = route_gpx(routes, geometry=geometry) if format == "gpx" else json.dumps(route_geojson(routes, geometry=geometry), ensure_ascii=False, indent=2)
        count = len(route_geojson(routes, geometry=geometry)["features"])
        if not count:
            raise ValueError("No route geometry found for selection")
        filename = f"{DOMAIN}_routes_" + dt_util.now().strftime("%Y-%m-%d_%H-%M-%S_%f") + "." + format
        output_file = self.export_path / filename
        await self.hass.async_add_executor_job(self._write_route_text, output_file, content)
        return {"record_count": count, "filename": filename, "path": str(output_file), "start_date": "", "end_date": ""}

    @staticmethod
    def _write_route_text(path: Path, content: str) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    async def async_export_trips(
        self,
        *,
        start_date: date | str | None = None,
        end_date: date | str | None = None,
    ) -> dict[str, Any]:
        start_date = _normalize_filter_date(start_date)
        end_date = _normalize_filter_date(end_date)

        if start_date is not None and end_date is not None and start_date > end_date:
            raise ValueError("start_date must not be after end_date")

        trips = await self.storage.load_archived_trips()
        filtered = []

        for trip in trips:
            if not isinstance(trip, dict):
                continue
            trip_date = _parse_local_date(trip.get("start_time"))
            if trip_date is None:
                continue
            if start_date is not None and trip_date < start_date:
                continue
            if end_date is not None and trip_date > end_date:
                continue
            filtered.append(trip)

        filtered.sort(key=lambda item: str(item.get("start_time") or ""))

        filename = f"{DOMAIN}_trips_" + dt_util.now().strftime("%Y-%m-%d_%H-%M-%S") + ".csv"
        output_file = self.export_path / filename
        rows = [_trip_row(trip) for trip in filtered]

        await self.hass.async_add_executor_job(
            functools.partial(self._write_csv, output_file, rows, TRIP_EXPORT_FIELDS)
        )

        return {
            "type": "trips",
            "record_count": len(rows),
            "filename": filename,
            "path": str(output_file),
            "start_date": start_date.isoformat() if start_date else "",
            "end_date": end_date.isoformat() if end_date else "",
        }


    async def async_export_journeys(
        self,
        journey_storage: Any,
        *,
        start_date: date | str | None = None,
        end_date: date | str | None = None,
    ) -> dict[str, Any]:
        """Export archived Journeys to one CSV file."""

        start_date = _normalize_filter_date(start_date)
        end_date = _normalize_filter_date(end_date)

        if (
            start_date is not None
            and end_date is not None
            and start_date > end_date
        ):
            raise ValueError("start_date must not be after end_date")

        journeys = await journey_storage.get_all_journeys()

        filtered = []
        for journey in journeys:
            data = (
                journey.to_dict()
                if hasattr(journey, "to_dict")
                else journey
                if isinstance(journey, dict)
                else None
            )
            if not isinstance(data, dict):
                continue

            journey_date = None
            raw_date = data.get("date")
            if raw_date:
                try:
                    journey_date = date.fromisoformat(str(raw_date))
                except ValueError:
                    journey_date = None

            if journey_date is None:
                journey_date = _parse_local_date(data.get("start_time"))

            if journey_date is None:
                continue
            if start_date is not None and journey_date < start_date:
                continue
            if end_date is not None and journey_date > end_date:
                continue

            filtered.append(journey)

        filtered.sort(
            key=lambda item: str(
                getattr(item, "start_time", None)
                or (
                    item.get("start_time")
                    if isinstance(item, dict)
                    else ""
                )
                or ""
            )
        )

        filename = (
            f"{DOMAIN}_journeys_"
            + dt_util.now().strftime("%Y-%m-%d_%H-%M-%S")
            + ".csv"
        )
        output_file = self.export_path / filename
        rows = [_journey_row(journey) for journey in filtered]

        await self.hass.async_add_executor_job(
            functools.partial(
                self._write_csv,
                output_file,
                rows,
                JOURNEY_EXPORT_FIELDS,
            )
        )

        return {
            "type": "journeys",
            "record_count": len(rows),
            "filename": filename,
            "path": str(output_file),
            "start_date": start_date.isoformat() if start_date else "",
            "end_date": end_date.isoformat() if end_date else "",
        }


    async def async_export_monthly_driving_statistics(
        self,
        journey_storage: Any,
    ) -> dict[str, Any]:
        """Export the complete driving history aggregated by calendar month."""

        trips = await self.storage.load_archived_trips()
        journeys = await journey_storage.get_all_journeys()
        periods: dict[str, dict[str, float | int]] = {}

        def empty_period() -> dict[str, float | int]:
            return {
                "distance": 0.0,
                "trip_count": 0,
                "journey_count": 0,
                "duration_seconds": 0,
            }

        def optional_float(value: Any) -> float | None:
            try:
                return float(value) if value is not None else None
            except (TypeError, ValueError):
                return None

        def optional_int(value: Any) -> int:
            try:
                return int(value) if value is not None else 0
            except (TypeError, ValueError):
                return 0

        def parse_local_datetime(value: Any) -> datetime | None:
            if not value:
                return None
            try:
                parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
                return dt_util.as_local(parsed)
            except (TypeError, ValueError):
                return None

        for trip in trips:
            if not isinstance(trip, dict):
                continue
            local_start = parse_local_datetime(trip.get("start_time"))
            if local_start is None:
                continue

            month = local_start.strftime("%Y-%m")
            period = periods.setdefault(month, empty_period())
            distance = max(0.0, optional_float(trip.get("distance_km")) or 0.0)
            duration = max(0, optional_int(trip.get("duration_seconds")))

            period["distance"] = float(period["distance"]) + distance
            period["trip_count"] = int(period["trip_count"]) + 1
            period["duration_seconds"] = int(period["duration_seconds"]) + duration

        for journey in journeys:
            data = (
                journey.to_dict()
                if hasattr(journey, "to_dict")
                else journey
                if isinstance(journey, dict)
                else None
            )
            if not isinstance(data, dict):
                continue
            local_start = parse_local_datetime(data.get("start_time"))
            if local_start is None:
                continue
            month = local_start.strftime("%Y-%m")
            # Do not create a month from a Journey alone. The driving export is
            # anchored to archived Trips, matching the monthly sensor semantics.
            if month in periods:
                periods[month]["journey_count"] = (
                    int(periods[month]["journey_count"]) + 1
                )

        rows: list[dict[str, Any]] = []
        for month in sorted(periods):
            period = periods[month]
            distance = float(period["distance"])
            duration_seconds = int(period["duration_seconds"])
            rows.append({
                "month": month,
                "distance_km": round(distance, 1),
                "trip_count": int(period["trip_count"]),
                "journey_count": int(period["journey_count"]),
                "driving_duration_seconds": duration_seconds,
                "driving_duration_hours": round(duration_seconds / 3600.0, 2),
            })

        filename = (
            f"{DOMAIN}_driving_monthly_"
            + dt_util.now().strftime("%Y-%m-%d_%H-%M-%S")
            + ".csv"
        )
        output_file = self.export_path / filename
        await self.hass.async_add_executor_job(
            functools.partial(
                self._write_csv,
                output_file,
                rows,
                MONTHLY_DRIVING_EXPORT_FIELDS,
            )
        )

        return {
            "type": "driving_monthly",
            "record_count": len(rows),
            "filename": filename,
            "path": str(output_file),
            "start_date": rows[0]["month"] if rows else "",
            "end_date": rows[-1]["month"] if rows else "",
        }


    @staticmethod
    def _write_csv(
        output_file: Path,
        rows: list[dict[str, Any]],
        fieldnames: tuple[str, ...],
    ) -> None:
        output_file.parent.mkdir(parents=True, exist_ok=True)
        with output_file.open("w", encoding="utf-8-sig", newline="") as file_handle:
            writer = csv.DictWriter(
                file_handle,
                fieldnames=fieldnames,
                delimiter=";",
                extrasaction="ignore",
            )
            writer.writeheader()
            writer.writerows(rows)
