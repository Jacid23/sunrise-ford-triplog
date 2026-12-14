"""Check vehicle-scoped visual routing without contacting any route service."""

import asyncio
from copy import deepcopy
from importlib import import_module
from pathlib import Path
from types import ModuleType, SimpleNamespace
import sys
from unittest.mock import AsyncMock

pkg = ModuleType("estimate_tests")
pkg.__path__ = [
    str(Path(__file__).parents[1] / "custom_components" / "sunrise_ford_triplog")
]
sys.modules[pkg.__name__] = pkg
estimates = import_module(".route_estimates", pkg.__name__)


def trip(uid, lon=2.02):
    return dict(
        trip_id=uid,
        start_latitude=1,
        start_longitude=2,
        end_latitude=1,
        end_longitude=lon,
        end_time="2025-02-12T12:10:00Z",
        distance_km=19,
        duration_seconds=600,
    )


def response(coords):
    return {
        "code": "Ok",
        "routes": [
            {
                "geometry": {"type": "LineString", "coordinates": coords},
                "duration": 20,
                "distance": 40,
            }
        ],
    }


def test_past_drives_keep_totals_and_real_geometry():
    trips = [
        trip("a"),
        trip("b"),
        trip("real", 2.04),
        trip("outside", 2.05),
        trip("loop", 2),
        trip("missing", None),
        dict(trip("open"), end_time=None),
    ]
    before = deepcopy(trips)
    runtime = {"history": SimpleNamespace(get_all_trips=AsyncMock(return_value=trips))}
    client = SimpleNamespace(
        base_url="local",
        async_directions=AsyncMock(
            return_value=response([[2, 1], [2.01, 1.005], [2.02, 1]])
        ),
    )
    ids = ["a", "b", "real", "loop", "missing", "open"]
    recorded = {
        "properties": {
            "trip_id": "real",
            "geometry_source": "raw",
            "raw_point_count": 2,
            "route_incomplete": True,
        }
    }
    for _ in range(2):
        features = [recorded]
        asyncio.run(estimates.add_estimates(runtime, ids, features, client))
        assert features[0] is recorded
        assert [f["properties"]["trip_id"] for f in features[1:]] == ["a", "b"]
        for item in features[1:]:
            assert item["properties"] == dict(
                trip_id=item["properties"]["trip_id"],
                estimated=True,
                geometry_source="estimated",
            )
            assert item["geometry"]["coordinates"][1] == [2.01, 1.005]
    client.async_directions.assert_awaited_once_with((1, 2), (1, 2.02), 250)
    assert trips == before


def test_bad_or_out_of_area_response_never_replaces_fallback():
    for r in [
        None,
        {},
        {"code": "NoRoute"},
        response([[2, 1]]),
        response([[2, 1], [40, 2]]),
        response([[2, 1], [1, float("nan")], [2.02, 1]]),
    ]:
        assert estimates._line(r, (1, 2), (1, 2.02)) is None


def test_one_failed_request_does_not_break_the_week():
    runtime = {
        "history": SimpleNamespace(
            get_all_trips=AsyncMock(return_value=[trip("a"), trip("b", 3)])
        )
    }
    client = SimpleNamespace(
        base_url="local",
        async_directions=AsyncMock(
            side_effect=[TimeoutError(), response([[2, 1], [3, 1]])]
        ),
    )
    features = []
    asyncio.run(estimates.add_estimates(runtime, ["a", "b"], features, client))
    assert [f["properties"]["trip_id"] for f in features] == ["b"]
