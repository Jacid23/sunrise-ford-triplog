"""
Sunrise Ford Triplog

History and statistics.

"""

from __future__ import annotations

import asyncio
import logging
from time import monotonic
from typing import Any

_LOGGER = logging.getLogger(__name__)

# All sensor entities are updated almost simultaneously. Keep the compact
# sensor snapshot briefly so only one entity performs the three SQLite reads.
_SENSOR_CACHE_TTL_SECONDS = 1.0


class FordTriplogHistory:
    """Manage trip history and statistics."""

    def __init__(self, storage):
        self.storage = storage
        self._sensor_data_lock = asyncio.Lock()
        self._sensor_data_cache: tuple[
            dict[str, Any],
            dict[str, Any] | None,
        ] | None = None
        self._sensor_data_cache_time = 0.0

    async def get_last_trip(self):
        return await self.storage.load_last_trip()

    async def get_sensor_data(self):
        """Return the shared compact data snapshot used by all sensors.

        Unlike ``get_statistics()``, this does not scan the trip archive. It
        reads only the SQLite statistics and last_trip records. Concurrent
        sensor updates share the same snapshot.
        """
        now = monotonic()
        if (
            self._sensor_data_cache is not None
            and now - self._sensor_data_cache_time < _SENSOR_CACHE_TTL_SECONDS
        ):
            return self._sensor_data_cache

        async with self._sensor_data_lock:
            now = monotonic()
            if (
                self._sensor_data_cache is not None
                and now - self._sensor_data_cache_time
                < _SENSOR_CACHE_TTL_SECONDS
            ):
                return self._sensor_data_cache

            statistics, last_trip = await asyncio.gather(
                self.storage.load_statistics(),
                self.storage.load_last_trip(),
            )

            snapshot = (
                statistics or {},
                last_trip,
            )
            self._sensor_data_cache = snapshot
            self._sensor_data_cache_time = monotonic()
            return snapshot

    def invalidate_sensor_data(self) -> None:
        """Invalidate the compact sensor snapshot."""
        self._sensor_data_cache = None
        self._sensor_data_cache_time = 0.0

    async def get_all_trips(self):
        """Load all archived trips from the selected storage backend."""
        return await self.storage.load_archived_trips()

    async def get_statistics(self):
        """Recalculate statistics from all archived records."""
        trips = await self.get_all_trips()

        total_distance = 0.0
        total_duration = 0
        trip_count = 0
        top_trip: dict[str, Any] | None = None
        top_trip_distance = -1.0

        for trip in trips:
            if not trip.get("include_in_statistics", True):
                continue

            trip_count += 1

            distance = float(trip.get("distance_km") or 0)
            duration_seconds = int(trip.get("duration_seconds") or 0)

            total_distance += distance
            total_duration += duration_seconds

            if distance > top_trip_distance:
                top_trip_distance = distance
                top_trip = {
                    "trip_id": trip.get("trip_id"),
                    "distance_km": round(distance, 1),
                    "duration_seconds": duration_seconds,
                    "start_time": trip.get("start_time"),
                    "end_time": trip.get("end_time"),
                    "start_address": trip.get("start_address"),
                    "end_address": trip.get("end_address"),
                }

        average_trip_distance = (
            total_distance / trip_count
            if trip_count
            else 0
        )
        average_trip_duration = (
            total_duration / trip_count
            if trip_count
            else 0
        )

        return {
            "trip_count": trip_count,
            "total_distance_km": round(total_distance, 1),
            "total_duration_seconds": total_duration,
            "average_trip_distance_km": round(average_trip_distance, 1),
            "average_trip_duration_seconds": round(average_trip_duration, 1),
            "top_trip": top_trip,
        }

    async def refresh_statistics(self):
        """Recalculate and persist statistics, then clear sensor cache."""
        statistics = await self.get_statistics()
        await self.storage.save_statistics(statistics)
        self.invalidate_sensor_data()

        _LOGGER.debug("Statistics refreshed: %s", statistics)
        return statistics
