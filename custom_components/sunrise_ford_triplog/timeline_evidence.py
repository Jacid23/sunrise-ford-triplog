"""Read private Timeline matches for the panel without changing archived trips."""

import hashlib
import json
import logging
from datetime import datetime
from math import isfinite
from pathlib import Path

_LOGGER = logging.getLogger(__name__)


def fingerprint(trip):
    """Keep label edits independent. Ignore matches when times or positions change."""
    keys = (
        "trip_id",
        "start_time",
        "end_time",
        "start_latitude",
        "start_longitude",
        "end_latitude",
        "end_longitude",
        "start_odometer",
        "end_odometer",
        "distance_km",
    )
    return hashlib.sha256(json.dumps([trip.get(k) for k in keys]).encode()).hexdigest()


def _seconds(value):
    stamp = datetime.fromisoformat(value)
    if stamp.tzinfo is None:
        raise ValueError("Missing time zone")
    return stamp.timestamp()


def _legs(trip, evidence):
    """Allocate the drive's measured distance in proportion to the matched legs."""
    stops, weights, km = evidence["stops"], evidence["weights"], evidence["km"]
    original = trip["start_time"]
    start = evidence.get("departure", original)
    if (
        not stops
        or len(weights) != len(stops) + 1
        or any(not isfinite(w) or w <= 0 for w in weights)
        or not isfinite(km)
        or km <= 0
        or _seconds(start) < _seconds(original)
    ):
        raise ValueError("Invalid drive split")
    left = {k: v for k, v in trip.items() if k.startswith("start_")}
    for index, weight in enumerate(weights):
        if index < len(stops):
            stop = stops[index]
            lat, lon = stop["coords"]
            if not (-90 <= lat <= 90 and -180 <= lon <= 180):
                raise ValueError("Invalid stop")
            right = {
                "end_latitude": lat,
                "end_longitude": lon,
                "end_address": stop.get("address", ""),
                "end_time": stop["arrival"],
            }
            if _seconds(stop["departure"]) <= _seconds(stop["arrival"]):
                raise ValueError("Invalid visit")
        else:
            right = {k: v for k, v in trip.items() if k.startswith("end_")}
        duration = _seconds(right["end_time"]) - _seconds(start)
        if duration <= 0:
            raise ValueError("Overlapping drive segments")
        distance = km * weight / sum(weights)
        part = {
            **left,
            **right,
            "start_time": start,
            "trip_id": f"{trip['trip_id']}~{index + 1}",
            "timeline_parent": trip["trip_id"],
            "duration_seconds": duration,
            "distance_km": distance,
            "average_speed_kmh": distance * 3600 / duration,
        }
        if index or start != original:
            part["_inferred_start"] = True
        if index < len(stops):
            part["_inferred_end"] = True
            left = {k.replace("end_", "start_", 1): v for k, v in right.items()}
            start = stop["departure"]
        yield part


def project(trips, evidence):
    if evidence["version"] != 1:
        raise ValueError("Unknown Timeline evidence version")
    splits, links = evidence["splits"], evidence["links"]
    result = []
    for trip in trips:
        key = fingerprint(trip)
        parts = list(_legs(trip, splits[key])) if key in splits else [trip.copy()]
        parts[0]["_source_key"] = key
        if key in links:
            parts[-1]["_next_visit"] = links[key]
        result.extend(parts)
    return result


def _load(path, trips):
    try:
        return project(trips, json.loads(Path(path).read_text("utf-8")))
    except FileNotFoundError:
        return trips
    except (OSError, TypeError, KeyError, ValueError, AttributeError, OverflowError):
        _LOGGER.warning("Unable to apply Timeline evidence. Using the original trips.")
        return trips


async def timeline_trips(hass, history):
    """Keep private matches outside the integration and its web assets."""
    trips = await history.get_all_trips()
    path = hass.config.path(
        ".storage", "sunrise_ford_triplog", "timeline_evidence.json"
    )
    return await hass.async_add_executor_job(_load, path, trips)
