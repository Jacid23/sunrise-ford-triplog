"""Display-only OSRM driving directions between archived vehicle endpoints."""

import asyncio
from math import isfinite

from .customers import endpoint
from .geo_distance import haversine_distance_m

SNAP_METERS = 250
MAX_POINTS = 2048


def _line(payload, start, end):
    """Keep only plausible, bounded GeoJSON. Ignore routing time and distance."""
    if not isinstance(payload, dict) or payload.get("code") != "Ok":
        return None
    routes = payload.get("routes")
    if not isinstance(routes, list) or not routes or not isinstance(routes[0], dict):
        return None
    geometry = routes[0].get("geometry")
    if not isinstance(geometry, dict) or geometry.get("type") != "LineString":
        return None
    coords = geometry.get("coordinates")
    if not isinstance(coords, list) or len(coords) < 2:
        return None
    for p in coords:
        if (
            not isinstance(p, list)
            or len(p) != 2
            or not all(type(x) in (int, float) and isfinite(x) for x in p)
            or abs(p[0]) > 180
            or abs(p[1]) > 90
        ):
            return None
    if coords[0] == coords[-1] or any(
        haversine_distance_m(*fix, pair[1], pair[0]) > SNAP_METERS
        for fix, pair in ((start, coords[0]), (end, coords[-1]))
    ):
        return None
    if len(coords) > MAX_POINTS:
        coords = [
            coords[round(i * (len(coords) - 1) / (MAX_POINTS - 1))]
            for i in range(MAX_POINTS)
        ]
    return {"type": "LineString", "coordinates": coords}


async def add_estimates(runtime, trip_ids, features, client):
    """Fill missing tracks for this vehicle only. Preserve recorded segments and gaps."""
    missing = set(trip_ids)
    for feature in features:
        p = feature["properties"]
        if not p.get("direct_line") and not (
            p.get("geometry_source") == "raw"
            and p.get("raw_point_count", 0) <= 2
            and not p.get("route_incomplete")
        ):
            missing.discard(p["trip_id"])
    if not missing:
        return
    pairs = {}
    for trip in await runtime["history"].get_all_trips():
        if trip.get("trip_id") not in missing or not trip.get("end_time"):
            continue
        start, end = (endpoint(trip, side)[0] for side in ("start", "end"))
        if (
            not start
            or not end
            or (0, 0) in (start, end)
            or haversine_distance_m(*start, *end) < 25
        ):
            continue
        pairs.setdefault((start, end), []).append(trip["trip_id"])

    cache = runtime.setdefault("_estimated_lines", {})
    limit = asyncio.Semaphore(3)
    results = {}

    async def lookup(pair):
        key = (client.base_url, pair)
        if key not in cache:
            async with limit:
                raw = await client.async_directions(*pair, SNAP_METERS)
                geometry = _line(raw, *pair)
                if geometry is None:
                    return
                if len(cache) >= 128:
                    cache.pop(next(iter(cache)))
                cache[key] = geometry
        results[pair] = cache[key]

    # Slow or unavailable routing must not prevent rendering the original stops.
    try:
        async with asyncio.timeout(4):
            await asyncio.gather(
                *(lookup(pair) for pair in pairs), return_exceptions=True
            )
    except TimeoutError:
        pass

    for pair, geometry in results.items():
        for trip_id in pairs[pair]:
            features.append(
                {
                    "type": "Feature",
                    "geometry": geometry,
                    "properties": {
                        "trip_id": trip_id,
                        "geometry_source": "estimated",
                        "estimated": True,
                    },
                }
            )
