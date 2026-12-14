"""Customer directory and local endpoint matching. No changes to archived trips."""

from __future__ import annotations

import math
import re
from uuid import uuid4

from .geo_distance import haversine_distance_m, validate_coordinate


def key(value):
    return re.sub(r"[\W_]+", " ", value.casefold()).strip()


def text(value, limit=200):
    if not isinstance(value, str) or len(value.strip()) > limit:
        raise ValueError(f"Expected text up to {limit} characters.")
    return value.strip()


def array(value, limit=100):
    if not isinstance(value, list) or len(value) > limit:
        raise ValueError(f"Expected a list of at most {limit} items.")
    return value


def point(lat, lon):
    if type(lat) not in (float, int) or type(lon) not in (float, int):
        return None
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        return None
    validate_coordinate(lat, lon)
    return lat, lon


def pin(raw):
    if not isinstance(raw, dict) or not point(
        raw.get("latitude"), raw.get("longitude")
    ):
        raise ValueError("Check latitude and longitude.")
    radius = raw.get("radiusMeters")
    if type(radius) not in (int, float) or not 1 <= radius <= 5000:
        raise ValueError("Radius must be between 1 and 5000 meters.")
    return {k: raw[k] for k in ("latitude", "longitude", "radiusMeters")}


def profile(raw):
    if not isinstance(raw, dict):
        raise ValueError("Invalid business profile.")
    return {
        k: text(raw.get(k) or "", 2048)
        for k in (
            "name",
            "address",
            "category",
            "phone",
            "website",
            "mapsUrl",
            "currentHours",
            "placeId",
        )
    }


def customer(raw):
    if not isinstance(raw, dict):
        raise ValueError("Invalid customer record.")
    uid = text(raw.get("id", ""), 128) or uuid4().hex
    name = text(raw.get("name", ""))
    color = text(raw.get("color", "#158b85"))
    category = raw.get("timelineCategory", "work")
    lane = raw.get("timelineContext", "work")
    if not re.fullmatch(r"[\w-]+", uid) or not key(name):
        raise ValueError("A customer needs a valid ID and name.")
    if not re.fullmatch(r"#[a-fA-F0-9]{6}", color):
        raise ValueError("Invalid customer color.")
    if category not in (
        "work",
        "place",
        "hotel",
        "supplies",
        "food",
        "gas",
    ) or lane not in ("work", "personal"):
        raise ValueError("Invalid category or lane.")
    aliases = [text(a) for a in array(raw.get("timelineAliases", []))]
    return {
        "id": uid,
        "name": name,
        "color": color,
        "contact": text(raw.get("contact", ""), 500),
        "notes": text(raw.get("notes", ""), 10000),
        "timelineCategory": category,
        "timelineContext": lane,
        "timelineAliases": list(dict.fromkeys(a for a in aliases if key(a))),
        "timelineLocations": [pin(p) for p in array(raw.get("timelineLocations", []))],
        "businessProfiles": [
            profile(p) for p in array(raw.get("businessProfiles", []), 30)
        ],
    }


def change(records, action, payload):
    """Validate the entire mutation before committing. Imports never replace edits."""
    by_id = {c["id"]: c for c in records}
    if action == "delete":
        uid = text(payload)
        if uid not in by_id:
            raise ValueError("Customer no longer exists.")
        del by_id[uid]
    elif action in ("save", "import"):
        batch = [payload] if action == "save" else array(payload, 1000)
        if not batch:
            raise ValueError("No customers to import.")
        names = {key(c["name"]): c["id"] for c in records}
        for raw in batch:
            c = customer(raw)
            uid, name = c["id"], key(c["name"])
            if action == "import" and (uid in by_id or name in names):
                continue
            if action == "save" and raw.get("id") and uid not in by_id:
                raise ValueError("Customer no longer exists.")
            if name in names and names[name] != uid:
                raise ValueError("That customer name is already in use.")
            by_id[uid] = c
            names[name] = uid
    else:
        raise ValueError("Unknown customer action.")
    return array(list(by_id.values()), 1000)


def endpoint(trip, side):
    addr = trip.get(side + "_address")
    fields = addr if isinstance(addr, dict) else {}
    coords = point(trip.get(side + "_latitude"), trip.get(side + "_longitude"))
    if coords is None:
        coords = point(fields.get("latitude"), fields.get("longitude"))
    label = (
        fields.get("display_name")
        or fields.get("display")
        or (addr if isinstance(addr, str) else "")
    )
    return coords, label, fields


class Directory:
    """Resolve name collisions with GPS. Keep ambiguous shared sites unassigned."""

    def __init__(self, records, places=None, home=None):
        self.places = places
        self.home = home or {}
        self.records = {c["id"]: c for c in records}
        self.names = {}
        self.pins = []
        for uid, c in self.records.items():
            for alias in [c["name"], *c["timelineAliases"]]:
                self.names.setdefault(key(alias), set()).add(uid)
            for p in c["timelineLocations"]:
                self.pins.append(
                    (p["latitude"], p["longitude"], p["radiusMeters"], uid)
                )

    def resolve(self, coords, label, fields):
        if coords and self.places:
            saved = self.places.resolve_cached(*coords)
            if saved:
                return {"name": saved["name"], "via": "place"}
        title = label.split(",")[0].strip()
        home = point(self.home.get("latitude"), self.home.get("longitude"))
        radius = self.home.get("radius")
        if key(title) == "home" or (
            coords
            and home
            and type(radius) in (int, float)
            and haversine_distance_m(*coords, *home) <= radius
        ):
            return {"name": "Home", "via": "home"}
        ids = set()
        for value in (label, title, str(fields.get("display") or "").split(",")[0]):
            ids = self.names.get(key(value), set())
            if ids:
                break
        if not ids and named_business(label, fields):
            return None
        distances = {}
        if coords:
            for lat, lon, radius, uid in self.pins:
                if abs(coords[0] - lat) * 111000 > radius:
                    continue
                distance = haversine_distance_m(*coords, lat, lon)
                if distance <= radius:
                    distances[uid] = min(distances.get(uid, math.inf), distance)
        # An exact name distinguishes neighboring departments on the same lot.
        candidates = ids.intersection(distances) or ids or set(distances)
        ranked = sorted((distances.get(uid, math.inf), uid) for uid in candidates)
        if not ranked or (len(ranked) > 1 and ranked[0][0] + 10 >= ranked[1][0]):
            return None
        distance, uid = ranked[0]
        c = self.records[uid]
        return {
            "name": c["name"],
            "id": uid,
            "color": c["color"],
            "category": c["timelineCategory"],
            "context": c["timelineContext"],
            "via": "alias" if uid in ids else "gps",
            "meters": round(distance) if math.isfinite(distance) else None,
        }


def named_business(label, fields):
    """Preserve a named neighboring business when a broad GPS circle covers it."""
    first = label.split(",")[0].strip()
    name = key(first)
    if not name or name in ("work stop", "unknown", "location", "home", "work", "stop"):
        return False
    if first[0].isdigit() or name.startswith(("gps ", "location ")):
        return False
    for field in ("road", "city", "state"):
        value = key(fields.get(field) or "")
        if value and (name == value or name.startswith(value + " ")):
            return False
    return True
