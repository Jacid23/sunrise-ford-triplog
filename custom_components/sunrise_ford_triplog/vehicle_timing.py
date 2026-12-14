"""Vehicle-only evidence for timing new drives. No external requests."""

from datetime import datetime
from math import isfinite

from .fordpass_gps_timestamp import gps_sensor_entity_id
from .geo_distance import haversine_distance_m
from .trip_start_position import coordinates

# Ford can leave ignition ON while the modem sleeps. Only move departure
# forward if a fresh, unchanged vehicle reading confirms a parked interval.
MIN_SLEEP_SECONDS = 15 * 60
SAMPLE_WINDOW = 90
PARK_RADIUS_M = 100


def paired_signals(tracker):
    gps = gps_sensor_entity_id(tracker)
    if not gps:
        return {}
    prefix = gps.removesuffix("_gps")
    return {
        "torque": prefix + "_wheeltorquestatus",
        "connection": prefix + "_deviceconnectivity",
    }


def stamp(value):
    try:
        parsed = (
            value if isinstance(value, datetime) else datetime.fromisoformat(str(value))
        )
    except (TypeError, ValueError, OverflowError):
        return None
    return parsed if parsed.tzinfo else None


def ignition(value):
    text = str(value).strip().lower()
    if text in ("on", "true", "1", "running"):
        return True
    if text in ("off", "false", "0", "stopped"):
        return False
    return None


def edge_time(fired, sample, previous=None):
    """Use Ford time for a fresh edge or a known end after a restart."""
    at = stamp(sample)
    if not at or at.timestamp() > fired.timestamp():
        return fired
    if previous:
        return at if at.timestamp() >= previous.timestamp() else fired
    return at if fired.timestamp() - at.timestamp() <= SAMPLE_WINDOW else fired


def begin(trip, state):
    trip.timing["version"] = 1
    if ignition(state.get("torque")) is False and trip.start_odometer is not None:
        trip.timing["pending"] = True


def observe(trip, state, now):
    """Adjust a delayed departure once. Disqualify any earlier movement."""
    info = trip.timing
    if not info.get("pending"):
        return False
    origin = coordinates(
        {"latitude": trip.start_latitude, "longitude": trip.start_longitude}
    )
    current = coordinates(state)
    try:
        mileage = float(state.get("odometer"))
    except (ValueError, TypeError):
        return False
    if not origin or not current or not isfinite(mileage):
        return False
    if (
        mileage != trip.start_odometer
        or haversine_distance_m(*origin, *current) > PARK_RADIUS_M
    ):
        info.pop("pending", None)
        return True
    started = stamp(trip.start_time)
    if not started:
        return False
    if state.get("connection") == "disconnected" and "sleep" not in info:
        info["sleep"] = now.isoformat()
        return True
    if ignition(state.get("torque")) is not True:
        return False
    sleep = stamp(info.get("sleep"))
    ready = stamp(state.get("torque_changed"))
    if (
        not sleep
        or not ready
        or ready.timestamp() - sleep.timestamp() < MIN_SLEEP_SECONDS
    ):
        info.pop("pending", None)
        return True
    wake = stamp(state.get("connection_changed"))
    reading = stamp(state.get("odometer_time"))
    if (
        state.get("connection") != "connected"
        or not wake
        or not reading
        or not started.timestamp() <= sleep.timestamp() < wake.timestamp()
        or abs(wake.timestamp() - ready.timestamp()) > SAMPLE_WINDOW
        or abs(reading.timestamp() - ready.timestamp()) > SAMPLE_WINDOW
        or not 0 <= now.timestamp() - ready.timestamp() <= SAMPLE_WINDOW
    ):
        return False
    info.pop("pending", None)
    info["ignition_on"] = trip.start_time
    trip.start_time = ready.astimezone(started.tzinfo).isoformat()
    return True


def resume(trip, stopped, started):
    """Preserve a short Smart Trip pause without adding it to driving time."""
    if not stopped:
        return
    interval = started.timestamp() - stopped.timestamp()
    if interval > 0:
        trip.timing["pause_seconds"] = trip.timing.get("pause_seconds", 0) + interval
    trip.timing.pop("pending", None)


def elapsed(start, end, timing):
    """Measure absolute elapsed seconds, including across a clock change."""
    return max(
        0, int(end.timestamp() - start.timestamp() - timing.get("pause_seconds", 0))
    )
