"""Read-only stop projection. Use local calendar boundaries and elapsed UTC time."""

from datetime import timedelta
from itertools import pairwise
from math import isfinite

from .customers import endpoint
from .geo_distance import haversine_distance_m

KM_PER_MILE = 1.609344


def number(value):
    return type(value) in (float, int) and isfinite(value)


def readings(trip):
    a, b = trip.get("start_odometer"), trip.get("end_odometer")
    return (a, b) if number(a) and number(b) and b >= a else None


def normalize_distance(trip, details, miles):
    """Native Ford copies odometer units into distance_km. Imported trips can already be km."""
    odo = readings(trip)
    distance = details.get("distance_km")
    if not miles or not odo or not number(distance):
        return
    delta = odo[1] - odo[0]
    if not delta or abs(delta - distance) > 0.051:
        return
    if abs(delta * KM_PER_MILE - distance) < abs(delta - distance):
        return
    details["distance_km"] = delta * KM_PER_MILE
    if number(details.get("average_speed_kmh")):
        details["average_speed_kmh"] *= KM_PER_MILE


def review_drive(trip, details):
    """Retain short movements with odometer change for the user to review."""
    km = details.get("distance_km")
    duration = details.get("duration_seconds")
    if (
        not number(km)
        or not number(duration)
        or not 0 < km <= 1.61
        or not 0 < duration <= 300
    ):
        return False
    a, b = endpoint(trip, "start")[0], endpoint(trip, "end")[0]
    return bool(a and b and haversine_distance_m(*a, *b) <= 200)


def adjacent_days(drives, selected, local_time):
    """Jump to real arrivals or departures, ignoring stationary cycles and empty dates."""
    active = {
        stamp.date()
        for trip in drives
        for key in ("start_time", "end_time")
        if trip.get(key) and (stamp := local_time(trip[key]))
    }
    previous = max((d for d in active if d < selected), default=None)
    following = min((d for d in active if d > selected), default=None)
    return {
        "previous": previous.isoformat() if previous else None,
        "next": following.isoformat() if following else None,
    }


def parked(trip, directory):
    """Only suppress redundant ignition cycles with corroborating GPS and odometer."""
    odo = readings(trip)
    if not odo or odo[0] != odo[1] or trip.get("distance_km") != 0:
        return False
    a, b = endpoint(trip, "start"), endpoint(trip, "end")
    if not a[0] or not b[0]:
        return False
    distance = haversine_distance_m(*a[0], *b[0])
    if distance > 100:
        return False
    left, right = (directory.resolve(*p) or {} for p in (a, b))
    if left and right:
        # Pin distances and match methods can differ within the same site.
        return (left.get("id") or left["name"]) == (right.get("id") or right["name"])
    road = a[2].get("road")
    return distance <= 30 or bool(road and road == b[2].get("road"))


def same_visit(before, after, elapsed, directory):
    if elapsed < 0:
        return False
    a, b = endpoint(before, "end"), endpoint(after, "start")
    distance = haversine_distance_m(*a[0], *b[0]) if a[0] and b[0] else None
    last, first = before.get("end_odometer"), after.get("start_odometer")
    if number(first) and number(last):
        if abs(first - last) > 0.05:
            return False
    elif elapsed > 86400:
        # Long gaps need evidence that the vehicle stayed parked.
        return False
    left, right = (directory.resolve(*p) or {} for p in (a, b))
    if distance is None or distance > 200:
        # A configured site can span several lots. Only bridge a wider gap
        # when both ends match its ID and the van's odometer did not change.
        return bool(
            after.get("timing")
            and number(last)
            and last == first
            and left.get("id")
            and left["id"] == right.get("id")
            and (distance is None or distance <= 500)
        )
    if left and right:
        return (left.get("id") or left["name"]) == (right.get("id") or right["name"])
    return True


def _matched_visits(before, after, arrival, departure, directory, local_time):
    """Use only the evidence for this exact pair of consecutive drives."""
    link = before.get("_next_visit")
    if (
        not isinstance(link, dict)
        or not link.get("next")
        or link["next"] != after.get("_source_key")
    ):
        return None
    if arrival.timestamp() >= departure.timestamp():
        return None
    if link.get("join"):
        left, right = (
            directory.resolve(*endpoint(t, side))
            for t, side in ((before, "end"), (after, "start"))
        )
        if (
            left
            and right
            and (left.get("id") or left["name"]) != (right.get("id") or right["name"])
        ):
            return None
        return [(arrival, departure, {**before, "_inferred_end": True}, after)]
    leave = local_time(link["leave"]) if isinstance(link.get("leave"), str) else None
    arrive = local_time(link["arrive"]) if isinstance(link.get("arrive"), str) else None
    if not leave and not arrive:
        return None
    stamps = [t.timestamp() for t in (arrival, leave, arrive, departure) if t]
    if any(a >= b for a, b in pairwise(stamps)):
        return None
    return [
        (arrival, leave, {**before, "_inferred_end": True} if leave else before, None),
        (
            arrive,
            departure,
            None,
            {**after, "_inferred_start": True} if arrive else after,
        ),
    ]


def archive_stops(trips, directory, local_time, days=None):
    """Pair a real arrival with the next real departure, even across journeys."""
    drives, ignored, spans = [], [], []
    ordered = []
    for trip in trips:
        start = local_time(trip.get("start_time"))
        if start:
            stamp = trip.get("end_time")
            ordered.append((start, local_time(stamp) if stamp else None, trip))
    ordered.sort(key=lambda item: item[0].timestamp())
    previous = None
    for start, end, trip in ordered:
        if end and end.timestamp() >= start.timestamp() and parked(trip, directory):
            if not days or start.date() in days:
                ignored.append(
                    {
                        "day": start.date().isoformat(),
                        "start_time": start.isoformat(),
                        "end_time": end.isoformat(),
                        "trip_id": trip.get("trip_id"),
                    }
                )
            continue
        drives.append(trip)
        if previous:
            arrival, before = previous
            matched = _matched_visits(
                before, trip, arrival, start, directory, local_time
            )
            if matched:
                spans.extend(
                    s
                    for s in matched
                    if not days or any(t and t.date() in days for t in s[:2])
                )
            elif not days or arrival.date() in days or start.date() in days:
                if same_visit(
                    before, trip, start.timestamp() - arrival.timestamp(), directory
                ):
                    spans.append((arrival, start, before, trip))
                else:
                    spans.extend(
                        [(arrival, None, before, None), (None, start, None, trip)]
                    )
        elif not days or start.date() in days:
            spans.append((None, start, None, trip))
        previous = (end, trip) if end and end.timestamp() >= start.timestamp() else None
    if previous and (not days or previous[0].date() in days):
        spans.append((previous[0], None, previous[1], None))
    return drives, ignored, spans


def split_hours(arrival, departure):
    """Durations in seconds. The local 9–5 window never spans a US DST change."""
    if not arrival or not departure:
        return None, None, None
    start, end = arrival.timestamp(), departure.timestamp()
    normal = 0
    day = arrival.replace(hour=9, minute=0, second=0, microsecond=0)
    while day.date() <= departure.date():
        if day.weekday() < 5:
            normal += max(
                0,
                min(end, day.replace(hour=17).timestamp())
                - max(start, day.timestamp()),
            )
        if day.date() == departure.date():
            break
        day += timedelta(days=1)
    total = round(end - start, 6)
    normal = round(normal, 6)
    return total, normal, round(total - normal, 6)


def stop_rows(spans, details, days, pauses):
    """Show a visit on arrival and departure dates. Only arrival owns the hours."""
    for arrival, departure, before, after in spans:
        start, end = arrival or departure, departure or arrival
        visible = [d for d in days if d in (start.date(), end.date())]
        if not visible:
            continue
        points = []
        for trip, side in ((before, "end"), (after, "start")):
            if trip is None:
                continue
            row = details[trip["trip_id"]]
            points.append(
                {
                    key: row.get(side + "_" + key)
                    for key in ("match", "business", "coords", "street", "location")
                }
            )
        primary = next((p for p in points if p["match"]), points[0])
        match = primary["match"] or {}
        if match:
            for trip, side in ((before, "end"), (after, "start")):
                if trip:
                    details[trip["trip_id"]][side + "_match"] = match
        total, normal, off = split_hours(arrival, departure)
        left = before.get("trip_id") if before else None
        right = after.get("trip_id") if after else None
        edits = pauses.get((left, right), {})
        override = edits.get("details", {})
        location = primary["location"] or primary["street"]
        name = (
            override.get("location")
            or match.get("name")
            or primary["business"]
            or primary["street"]
            or location
            or "GPS stop"
        )
        for day in visible:
            yield {
                "type": "stop",
                "estimated_departure": bool(
                    after and (after.get("timing") or {}).get("ignition_on")
                ),
                "timeline": bool(
                    (before and before.get("_inferred_end"))
                    or (after and after.get("_inferred_start"))
                ),
                "day": day.isoformat(),
                "start_time": start.isoformat(),
                "arrival": arrival.isoformat() if arrival else None,
                "departure": departure.isoformat() if departure else None,
                "continuation": day != start.date(),
                "visit_id": f"{left or ''}/{right or ''}",
                "name": name,
                "address": location,
                "detected_location": name,
                "match": match,
                "points": points,
                "duration_seconds": total,
                "normal_seconds": normal,
                "off_seconds": off,
                **edits,
            }
