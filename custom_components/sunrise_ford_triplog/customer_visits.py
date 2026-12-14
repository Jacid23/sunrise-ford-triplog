"""Derive customer activity from the archive without manufacturing journeys."""

from .customers import endpoint, named_business, street_address
from .visit_timeline import archive_stops, split_hours
from .location_label import us_address


def visit_history(trips, directory, local_time):
    """Show arrivals, plus unmatched departures. Estimate dwell only between nearby fixes."""
    events = []
    _, _, spans = archive_stops(trips, directory, local_time)
    for arrival, departure, before, after in spans:
        side = "end" if arrival else "start"
        trip = before or after
        stamp = arrival or departure
        coords, label, fields = endpoint(trip, side)
        match = directory.resolve(coords, label, fields) or {}
        if not match and before and after:
            match = directory.resolve(*endpoint(after, "start")) or {}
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
            "day": stamp.date().isoformat(),
            "time": stamp.isoformat(),
            "name": name or "Unknown",
            "address": us_address(fields) or fields.get("display") or label,
            "customer": uid,
            "coords": coords,
            "side": side,
            "via": match.get("via"),
            "seconds": None,
        }
        if side == "start" and not uid:
            continue
        item["seconds"] = split_hours(arrival, departure)[0]
        events.append(item)
    return events
