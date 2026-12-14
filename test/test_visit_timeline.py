"""Billing and filtering regressions independent of a running HA instance."""

from datetime import date, datetime
from importlib import import_module
from pathlib import Path
import sys
import types
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

import pytest

pkg = types.ModuleType("visit_test")
pkg.__path__ = [
    str(Path(__file__).parents[1] / "custom_components" / "sunrise_ford_triplog")
]
sys.modules[pkg.__name__] = pkg
timeline = import_module(".visit_timeline", pkg.__name__)
exports = import_module(".visit_export", pkg.__name__)
empty = import_module(".customers", pkg.__name__).Directory([])
parse = datetime.fromisoformat


def test_overnight_split_and_weekend():
    assert timeline.split_hours(
        parse("2026-01-09T15:30:00-05:00"), parse("2026-01-10T02:45:00-05:00")
    ) == (40500, 5400, 35100)
    assert timeline.split_hours(
        parse("2026-01-10T09:00:00-05:00"), parse("2026-01-10T18:00:00-05:00")
    ) == (32400, 0, 32400)
    assert timeline.split_hours(None, parse("2026-01-10T02:00")) == (None, None, None)


def test_elapsed_time_handles_both_clock_changes():
    try:
        zone = ZoneInfo("America/New_York")
    except ZoneInfoNotFoundError:
        pytest.skip("Time zone database not present")
    for month, day, hours in [(3, 8, 3), (11, 1, 5)]:
        total, normal, off = timeline.split_hours(
            datetime(2026, month, day, tzinfo=zone),
            datetime(2026, month, day, 4, tzinfo=zone),
        )
        assert total == off == hours * 3600 and normal == 0


def test_parked_cycles_do_not_split_visits_or_create_navigation_dates():
    def drive(uid, day, a, b):
        return dict(
            trip_id=uid,
            start_time=f"2026-02-{day}T16:00:00+00:00",
            end_time=f"2026-02-{day}T16:30:00+00:00",
            start_odometer=a,
            end_odometer=b,
            distance_km=b - a,
            start_latitude=1,
            start_longitude=2,
            end_latitude=1,
            end_longitude=2,
        )

    a, idle, b = (
        drive("a", "10", 5, 6),
        drive("idle", "11", 6, 6),
        drive("b", "12", 6, 7),
    )
    days = [date(2026, 2, i) for i in (10, 11, 12)]
    active, ignored, spans = timeline.archive_stops([b, idle, a], empty, parse, days)
    assert active == [a, b] and len(ignored) == 1
    assert timeline.adjacent_days(active, days[1], parse) == {
        "previous": "2026-02-10",
        "next": "2026-02-12",
    }
    assert timeline.adjacent_days(active, days[0], parse) == {
        "previous": None,
        "next": "2026-02-12",
    }
    assert timeline.adjacent_days(active, days[-1], parse)["next"] is None
    rows = list(timeline.stop_rows(spans, {"a": {}, "b": {}}, days, {}))
    complete = [r for r in rows if r["duration_seconds"] is not None]
    assert len(complete) == 3 and sum(not r["continuation"] for r in complete) == 1
    numeric = list(exports.records(complete, lambda v: v))
    assert len(numeric) == 1 and numeric[0][7] == 47.5
    assert numeric[0][5:7] == [15.5, 32]
    assert not timeline.parked(dict(idle, end_odometer=None), empty)
    assert not timeline.parked(dict(idle, end_latitude=2), empty)
    assert not timeline.parked(dict(idle, end_odometer=6.1), empty)
    assert not timeline.same_visit(a, dict(b, start_odometer=9), 3700, empty)


def test_distance_units_and_review():
    drive = dict(start_odometer=1, end_odometer=11)
    for distance, miles, expected in [
        (10, True, 16.09344),
        (16.1, True, 16.1),
        (10, False, 10),
    ]:
        details = dict(distance_km=distance)
        timeline.normalize_distance(drive, details, miles)
        assert details["distance_km"] == pytest.approx(expected)
    short = dict(
        start_latitude=1, end_latitude=1.0003, start_longitude=1, end_longitude=1
    )
    assert timeline.review_drive(short, dict(distance_km=1, duration_seconds=70))
    assert not timeline.review_drive(short, dict(distance_km=10, duration_seconds=70))


def test_csv_keeps_numbers_and_escapes_spreadsheet_formulas():
    csv = exports.csv_bytes([["=2+3", 0.125, 2.75, None]]).decode("utf-8-sig")
    assert "'=2+3,0.125,2.75," in csv
