"""
Sunrise Ford Triplog

Track your Ford.

Journey data model.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Final, Literal
from uuid import uuid4
from hashlib import sha256

from .const import GENERATOR, JOURNEY_SCHEMA_VERSION, VERSION

JourneyItemType = Literal["trip"]

_ITEM_TRIP: Final = "trip"
_VALID_ITEM_TYPES: Final = {_ITEM_TRIP}


def build_pause_id(after_item_id: str, before_item_id: str) -> str:
    """Return a stable identifier for a pause between two journey items."""

    value = f"{str(after_item_id).strip()}|{str(before_item_id).strip()}"
    digest = sha256(value.encode("utf-8")).hexdigest()[:16]
    return f"pause_{digest}"


def _as_float(value: Any, default: float = 0.0) -> float:
    """Return a value as float without raising conversion errors."""

    if value is None or isinstance(value, bool):
        return default

    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def _as_int(value: Any, default: int = 0) -> int:
    """Return a value as integer without raising conversion errors."""

    if value is None or isinstance(value, bool):
        return default

    try:
        return int(float(value))
    except (TypeError, ValueError):
        return default


def _as_optional_float(value: Any) -> float | None:
    """Return an optional float value."""

    if value is None or isinstance(value, bool):
        return None

    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _as_optional_string(value: Any) -> str | None:
    """Return an optional non-empty string."""

    if value is None:
        return None

    result = str(value).strip()
    return result or None


def _normalize_iso_datetime(value: Any) -> str | None:
    """Return an ISO datetime string when the value is usable."""

    if isinstance(value, datetime):
        return value.isoformat()

    return _as_optional_string(value)


def _date_from_datetime(value: str | None) -> str | None:
    """Return the ISO date part of an ISO datetime string."""

    if not value:
        return None

    try:
        return datetime.fromisoformat(value).date().isoformat()
    except ValueError:
        return value[:10] if len(value) >= 10 else None


@dataclass(slots=True)
class JourneyItem:
    """Reference to one trip inside a journey."""

    item_type: JourneyItemType
    item_id: str
    start_time: str | None = None
    end_time: str | None = None

    distance_km: float | None = None
    duration_seconds: int | None = None

    start_location: str | None = None
    start_address: str | None = None
    start_latitude: float | None = None
    start_longitude: float | None = None
    start_location_source: str | None = None

    end_location: str | None = None
    end_address: str | None = None
    end_latitude: float | None = None
    end_longitude: float | None = None
    end_location_source: str | None = None

    def __post_init__(self) -> None:
        """Validate and normalize the journey item."""

        if self.item_type not in _VALID_ITEM_TYPES:
            raise ValueError(
                f"Unsupported journey item type: {self.item_type}"
            )

        self.item_id = str(self.item_id).strip()
        if not self.item_id:
            raise ValueError("Journey item ID must not be empty")

        self.start_time = _normalize_iso_datetime(self.start_time)
        self.end_time = _normalize_iso_datetime(self.end_time)

        self.distance_km = _as_optional_float(self.distance_km)
        self.duration_seconds = (
            None
            if self.duration_seconds is None
            else max(0, _as_int(self.duration_seconds))
        )

        for field_name in (
            "start_location",
            "start_address",
            "start_location_source",
            "end_location",
            "end_address",
            "end_location_source",
        ):
            setattr(
                self,
                field_name,
                _as_optional_string(getattr(self, field_name)),
            )

        self.start_latitude = _as_optional_float(self.start_latitude)
        self.start_longitude = _as_optional_float(self.start_longitude)
        self.end_latitude = _as_optional_float(self.end_latitude)
        self.end_longitude = _as_optional_float(self.end_longitude)

    def to_dict(self) -> dict[str, Any]:
        """Serialize the journey item."""

        data = {
            "type": self.item_type,
            "id": self.item_id,
            "start_time": self.start_time,
            "end_time": self.end_time,
            "distance_km": self.distance_km,
            "duration_seconds": self.duration_seconds,
            "start_location": self.start_location,
            "start_address": self.start_address,
            "start_latitude": self.start_latitude,
            "start_longitude": self.start_longitude,
            "start_location_source": self.start_location_source,
            "end_location": self.end_location,
            "end_address": self.end_address,
            "end_latitude": self.end_latitude,
            "end_longitude": self.end_longitude,
            "end_location_source": self.end_location_source,
        }

        return {
            key: value
            for key, value in data.items()
            if value is not None
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> JourneyItem:
        """Create a journey item from stored data."""

        return cls(
            item_type=str(data.get("type", "")).strip(),
            item_id=str(data.get("id", "")).strip(),
            start_time=data.get("start_time"),
            end_time=data.get("end_time"),
            distance_km=data.get("distance_km"),
            duration_seconds=data.get("duration_seconds"),
            start_location=data.get("start_location"),
            start_address=data.get("start_address"),
            start_latitude=data.get("start_latitude"),
            start_longitude=data.get("start_longitude"),
            start_location_source=data.get("start_location_source"),
            end_location=data.get("end_location"),
            end_address=data.get("end_address"),
            end_latitude=data.get("end_latitude"),
            end_longitude=data.get("end_longitude"),
            end_location_source=data.get("end_location_source"),
        )


@dataclass(slots=True)
class FordTriplogJourney:
    """Represent one daily journey containing trips."""

    journey_id: str = field(
        default_factory=lambda: f"journey_{uuid4().hex}"
    )
    created: str = field(
        default_factory=lambda: datetime.now().astimezone().isoformat()
    )
    date: str | None = None

    start_time: str | None = None
    end_time: str | None = None

    start_address: str | None = None
    end_address: str | None = None

    start_latitude: float | None = None
    start_longitude: float | None = None
    end_latitude: float | None = None
    end_longitude: float | None = None

    trip_ids: list[str] = field(default_factory=list)
    items: list[JourneyItem] = field(default_factory=list)
    pause_overrides: dict[str, dict[str, Any]] = field(default_factory=dict)

    trip_count: int = 0

    distance_km: float = 0.0
    driving_duration_seconds: int = 0
    total_duration_seconds: int = 0

    schema: int = JOURNEY_SCHEMA_VERSION
    generator: str = GENERATOR
    version: str = VERSION

    def __post_init__(self) -> None:
        """Normalize values and rebuild derived fields."""

        self.journey_id = str(self.journey_id).strip()
        if not self.journey_id:
            raise ValueError("Journey ID must not be empty")

        self.created = (
            _normalize_iso_datetime(self.created)
            or datetime.now().astimezone().isoformat()
        )
        self.start_time = _normalize_iso_datetime(self.start_time)
        self.end_time = _normalize_iso_datetime(self.end_time)

        self.start_address = _as_optional_string(self.start_address)
        self.end_address = _as_optional_string(self.end_address)

        self.start_latitude = _as_optional_float(self.start_latitude)
        self.start_longitude = _as_optional_float(self.start_longitude)
        self.end_latitude = _as_optional_float(self.end_latitude)
        self.end_longitude = _as_optional_float(self.end_longitude)

        self.distance_km = max(0.0, _as_float(self.distance_km))
        self.driving_duration_seconds = max(
            0,
            _as_int(self.driving_duration_seconds),
        )

        normalized_items: list[JourneyItem] = []
        for item in self.items:
            if isinstance(item, JourneyItem):
                normalized_items.append(item)
            elif isinstance(item, dict):
                # Records written by older builds may still contain
                # non-trip items; they are no longer part of a journey.
                if str(item.get("type", "")).strip() not in _VALID_ITEM_TYPES:
                    continue
                normalized_items.append(JourneyItem.from_dict(item))
            else:
                raise TypeError(
                    "Journey items must be JourneyItem objects or dictionaries"
                )

        self.items = normalized_items
        normalized_pause_overrides: dict[str, dict[str, Any]] = {}
        if isinstance(self.pause_overrides, dict):
            for pause_id, override in self.pause_overrides.items():
                normalized_id = str(pause_id).strip()
                if normalized_id and isinstance(override, dict):
                    normalized_pause_overrides[normalized_id] = dict(override)
        self.pause_overrides = normalized_pause_overrides
        self._rebuild_references()
        self.recalculate()

        if self.date is None:
            self.date = _date_from_datetime(self.start_time)

    def add_trip(
        self,
        trip_id: str,
        *,
        start_time: str | datetime | None = None,
        end_time: str | datetime | None = None,
        distance_km: float = 0.0,
        duration_seconds: int = 0,
        start_location: str | None = None,
        start_address: str | None = None,
        start_latitude: float | None = None,
        start_longitude: float | None = None,
        start_location_source: str | None = None,
        end_location: str | None = None,
        end_address: str | None = None,
        end_latitude: float | None = None,
        end_longitude: float | None = None,
        end_location_source: str | None = None,
    ) -> bool:
        """Add a trip reference and its aggregate values.

        Return False when the trip is already part of this journey.
        """

        normalized_id = str(trip_id).strip()
        if not normalized_id:
            raise ValueError("Trip ID must not be empty")

        if normalized_id in self.trip_ids:
            return False

        item = JourneyItem(
            item_type=_ITEM_TRIP,
            item_id=normalized_id,
            start_time=start_time,
            end_time=end_time,
            distance_km=max(0.0, _as_float(distance_km)),
            duration_seconds=max(0, _as_int(duration_seconds)),
            start_location=start_location,
            start_address=start_address,
            start_latitude=start_latitude,
            start_longitude=start_longitude,
            start_location_source=start_location_source,
            end_location=end_location,
            end_address=end_address,
            end_latitude=end_latitude,
            end_longitude=end_longitude,
            end_location_source=end_location_source,
        )
        self.items.append(item)

        self.distance_km += max(0.0, _as_float(distance_km))
        self.driving_duration_seconds += max(
            0,
            _as_int(duration_seconds),
        )

        self._apply_boundary_data(
            item=item,
            start_address=start_address,
            end_address=end_address,
            start_latitude=start_latitude,
            start_longitude=start_longitude,
            end_latitude=end_latitude,
            end_longitude=end_longitude,
        )
        self._rebuild_references()
        self.recalculate()
        return True

    def recalculate(self) -> None:
        """Recalculate all values derived from current journey data."""

        self.trip_count = len(self.trip_ids)

        if self.items:
            first_item = self.items[0]
            last_item = self.items[-1]

            if first_item.start_time:
                self.start_time = first_item.start_time
            if last_item.end_time:
                self.end_time = last_item.end_time

        self.date = self.date or _date_from_datetime(self.start_time)
        self.total_duration_seconds = self._calculate_total_duration()
        self.distance_km = round(self.distance_km, 3)

    def is_same_day(self) -> bool:
        """Return whether the journey starts and ends on the same date."""

        start_date = _date_from_datetime(self.start_time)
        end_date = _date_from_datetime(self.end_time)

        if start_date is None or end_date is None:
            return True

        return start_date == end_date

    def to_dict(self) -> dict[str, Any]:
        """Serialize the complete journey."""

        self._rebuild_references()
        self.recalculate()

        return {
            "schema": self.schema,
            "journey_id": self.journey_id,
            "created": self.created,
            "date": self.date,
            "start_time": self.start_time,
            "end_time": self.end_time,
            "start_address": self.start_address,
            "end_address": self.end_address,
            "start_latitude": self.start_latitude,
            "start_longitude": self.start_longitude,
            "end_latitude": self.end_latitude,
            "end_longitude": self.end_longitude,
            "trip_ids": list(self.trip_ids),
            "items": [item.to_dict() for item in self.items],
            "pause_overrides": dict(self.pause_overrides),
            "trip_count": self.trip_count,
            "distance_km": self.distance_km,
            "driving_duration_seconds": self.driving_duration_seconds,
            "total_duration_seconds": self.total_duration_seconds,
            "generator": self.generator,
            "version": self.version,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> FordTriplogJourney:
        """Create a journey from stored data."""

        if not isinstance(data, dict):
            raise TypeError("Journey data must be a dictionary")

        raw_items = data.get("items", [])
        items = raw_items if isinstance(raw_items, list) else []

        return cls(
            schema=_as_int(
                data.get("schema"),
                JOURNEY_SCHEMA_VERSION,
            ),
            journey_id=str(data.get("journey_id", "")).strip(),
            created=data.get("created"),
            date=_as_optional_string(data.get("date")),
            start_time=data.get("start_time"),
            end_time=data.get("end_time"),
            start_address=data.get("start_address"),
            end_address=data.get("end_address"),
            start_latitude=data.get("start_latitude"),
            start_longitude=data.get("start_longitude"),
            end_latitude=data.get("end_latitude"),
            end_longitude=data.get("end_longitude"),
            trip_ids=list(data.get("trip_ids", [])),
            items=items,
            pause_overrides=(
                dict(data.get("pause_overrides", {}))
                if isinstance(data.get("pause_overrides"), dict)
                else {}
            ),
            trip_count=_as_int(data.get("trip_count")),
            distance_km=_as_float(data.get("distance_km")),
            driving_duration_seconds=_as_int(
                data.get("driving_duration_seconds")
            ),
            total_duration_seconds=_as_int(
                data.get("total_duration_seconds")
            ),
            generator=str(data.get("generator", GENERATOR)),
            version=str(data.get("version", VERSION)),
        )

    def _rebuild_references(self) -> None:
        """Rebuild ordered, duplicate-free trip references."""

        trip_ids: list[str] = []
        seen: set[tuple[str, str]] = set()
        unique_items: list[JourneyItem] = []

        for item in self.items:
            key = (item.item_type, item.item_id)
            if key in seen:
                continue

            seen.add(key)
            unique_items.append(item)

            if item.item_type == _ITEM_TRIP:
                trip_ids.append(item.item_id)

        self.items = unique_items
        self.trip_ids = trip_ids

    def _apply_boundary_data(
        self,
        *,
        item: JourneyItem,
        start_address: str | None,
        end_address: str | None,
        start_latitude: float | None,
        start_longitude: float | None,
        end_latitude: float | None,
        end_longitude: float | None,
    ) -> None:
        """Update journey start and end information from a trip."""

        if self.trip_count == 0:
            self.start_address = _as_optional_string(start_address)
            self.start_latitude = _as_optional_float(start_latitude)
            self.start_longitude = _as_optional_float(start_longitude)

            if item.start_time:
                self.start_time = item.start_time

        normalized_end_address = _as_optional_string(end_address)
        if normalized_end_address is not None:
            self.end_address = normalized_end_address

        normalized_end_latitude = _as_optional_float(end_latitude)
        if normalized_end_latitude is not None:
            self.end_latitude = normalized_end_latitude

        normalized_end_longitude = _as_optional_float(end_longitude)
        if normalized_end_longitude is not None:
            self.end_longitude = normalized_end_longitude

        if item.end_time:
            self.end_time = item.end_time

    def _calculate_total_duration(self) -> int:
        """Calculate elapsed journey duration from start to end."""

        if self.start_time and self.end_time:
            try:
                start = datetime.fromisoformat(self.start_time)
                end = datetime.fromisoformat(self.end_time)
                return max(0, int((end - start).total_seconds()))
            except (TypeError, ValueError):
                pass

        return self.driving_duration_seconds
