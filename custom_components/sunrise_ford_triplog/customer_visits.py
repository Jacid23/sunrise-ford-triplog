"""Derive customer activity from the archive without manufacturing journeys."""

from .customers import endpoint, named_business, street_address
from .geo_distance import haversine_distance_m
from .location_label import us_address


def visit_history(trips, directory, local_time):
    """Show arrivals, plus unmatched departures. Estimate dwell only between nearby fixes."""
    events = []
    previous = None
    ordered = [(local_time(t.get("start_time")), t) for t in trips]
    for start, trip in sorted(
        ordered, key=lambda pair: pair[0].timestamp() if pair[0] else 0
    ):
        end = local_time(trip.get("end_time"))
        if not start:
            previous = None
            continue
        for side, stamp in (("start", start), ("end", end)):
            if not stamp:
                previous = None
                continue
            coords, label, fields = endpoint(trip, side)
            match = directory.resolve(coords, label, fields) or {}
            uid = match.get("id")
            street = street_address(label, fields)
            name = match.get("name") or street or label.split(",")[0].strip()
            if not match and named_business(label, fields):
                name = label.split(",")[0].strip()
            if name.isdigit() or name in ("Work stop", "GPS"):
                name = fields.get("city") or label
            item = {
                "street": street,
                "business": label.split(",")[0].strip()
                if named_business(label, fields)
                else "",
                "day": start.date().isoformat(),
                "time": stamp.isoformat(),
                "name": name or "Unknown",
                "address": us_address(fields) or fields.get("display") or label,
                "customer": uid,
                "coords": coords,
                "side": side,
                "via": match.get("via"),
                "seconds": None,
            }
            if side == "start":
                if previous:
                    arrival, arrival_time = previous
                    elapsed = stamp.timestamp() - arrival_time.timestamp()
                    same = arrival["customer"] == uid and (
                        uid
                        or (
                            arrival["via"] == item["via"]
                            and arrival["name"] == item["name"]
                        )
                    )
                    if (
                        same
                        and 0 <= elapsed <= 86400
                        and coords
                        and arrival["coords"]
                        and haversine_distance_m(*coords, *arrival["coords"]) <= 200
                    ):
                        arrival["seconds"] = round(elapsed)
                        continue
                if not uid:
                    continue
            if side == "end":
                previous = item, stamp
            events.append(item)
    return events
