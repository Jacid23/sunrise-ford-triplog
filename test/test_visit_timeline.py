"""Billing and filtering regressions independent of a running HA instance."""

import sys
import types
from datetime import date, datetime
from importlib import import_module
from pathlib import Path
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

import pytest

pkg = types.ModuleType("visit_test")
pkg.__path__ = [
    str(Path(__file__).parents[1] / "custom_components" / "sunrise_ford_triplog")
]
sys.modules[pkg.__name__] = pkg
timeline = import_module(".visit_timeline", pkg.__name__)
evidence = import_module(".timeline_evidence", pkg.__name__)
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
        return {
            "trip_id": uid,
            "start_time": f"2026-02-{day}T16:00:00+00:00",
            "end_time": f"2026-02-{day}T16:30:00+00:00",
            "start_odometer": a,
            "end_odometer": b,
            "distance_km": b - a,
            "start_latitude": 1,
            "start_longitude": 2,
            "end_latitude": 1,
            "end_longitude": 2,
        }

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
    assert [(r["day"], r["continuation"]) for r in complete] == [
        ("2026-02-10", False),
        ("2026-02-12", True),
    ]
    assert complete[0]["visit_id"] == complete[1]["visit_id"]
    assert complete[0]["departure"] == b["start_time"]
    assert complete[1]["arrival"] == a["end_time"]
    assert list(timeline.stop_rows(spans, {}, days[1:2], {})) == []
    _, stationary, parked_spans = timeline.archive_stops(
        [a, idle, b], empty, parse, days[1:2]
    )
    assert stationary == ignored and parked_spans == []
    numeric = list(exports.records(complete, lambda v: v))
    assert len(numeric) == 1 and numeric[0][7] == 47.5
    assert numeric[0][5:7] == [15.5, 32]
    assert not timeline.parked(dict(idle, end_odometer=None), empty)
    assert not timeline.parked(dict(idle, end_latitude=2), empty)
    assert not timeline.parked(dict(idle, end_odometer=6.1), empty)
    assert not timeline.same_visit(a, dict(b, start_odometer=9), 3700, empty)


@pytest.mark.parametrize("end_day", [10, 11, 19])
def test_stop_dates_and_export_across_day_and_week_boundaries(end_day):
    arrival = parse("2026-02-10T16:00:00-05:00")
    departure = parse(f"2026-02-{end_day}T17:30:00-05:00")
    spans = [(arrival, departure, {"trip_id": "a"}, {"trip_id": "b"})]
    days = [date(2026, 2, i) for i in range(10, 20)]
    details = {"a": {}, "b": {}}
    rows = list(timeline.stop_rows(spans, details, days, {}))
    expected = ["2026-02-10"]
    if end_day != 10:
        expected.append(departure.date().isoformat())
    assert [r["day"] for r in rows] == expected
    assert rows == [
        r for day in days for r in timeline.stop_rows(spans, details, [day], {})
    ]
    assert all(
        r["duration_seconds"] == (departure - arrival).total_seconds() for r in rows
    )
    assert len(list(exports.records(rows, lambda v: v))) == 1
    assert list(exports.records(rows[1:], lambda v: v)) == []


def test_distance_units_and_review():
    drive = {"start_odometer": 1, "end_odometer": 11}
    for distance, miles, expected in [
        (10, True, 16.09344),
        (16.1, True, 16.1),
        (10, False, 10),
    ]:
        details = {"distance_km": distance}
        timeline.normalize_distance(drive, details, miles)
        assert details["distance_km"] == pytest.approx(expected)
    short = {
        "start_latitude": 1,
        "end_latitude": 1.0003,
        "start_longitude": 1,
        "end_longitude": 1,
    }
    assert timeline.review_drive(short, {"distance_km": 1, "duration_seconds": 70})
    assert not timeline.review_drive(short, {"distance_km": 10, "duration_seconds": 70})


def test_csv_keeps_numbers_and_escapes_spreadsheet_formulas():
    csv = exports.csv_bytes([["=2+3", 0.125, 2.75, None]]).decode("utf-8-sig")
    assert "'=2+3,0.125,2.75," in csv


def test_timeline_link_requires_unchanged_neighbors():
    a = {
        "trip_id": "a",
        "start_time": "2026-02-10T09:00:00+00:00",
        "end_time": "2026-02-10T10:00:00+00:00",
    }
    b = {
        "trip_id": "b",
        "start_time": "2026-02-12T12:00:00+00:00",
        "end_time": "2026-02-12T12:30:00+00:00",
    }
    link = {"next": evidence.fingerprint(b), "join": True}
    data = {"version": 1, "links": {evidence.fingerprint(a): link}, "splits": {}}

    def complete(raw, days=None):
        trips = evidence.project(raw, data)
        spans = timeline.archive_stops(trips, empty, parse, days)[2]
        return [s for s in spans if s[0] and s[1]]

    assert len(complete([a, b])) == 1
    assert not complete([a, {**b, "start_odometer": 5}])
    assert not complete([a, {**a, "trip_id": "extra"}, b])
    assert not complete([a, b], [date(2026, 2, 11)])
    assert "_next_visit" not in a
    link.pop("join")
    link.update(leave="2026-02-11T09:00:00+00:00", arrive="2026-02-11T13:00:00+00:00")
    assert len(complete([a, b], [date(2026, 2, 11)])) == 2
    link.update(arrive="2026-02-11T08:00:00+00:00")
    assert not complete([a, b])


def test_timeline_split_preserves_mileage_and_marks_estimates():
    original = {
        "trip_id": "abc",
        "distance_km": 12,
        "start_time": "2026-02-10T09:00:00+00:00",
        "end_time": "2026-02-10T11:30:00+00:00",
    }
    split = {
        "km": 12,
        "weights": [1, 2],
        "stops": [
            {
                "arrival": "2026-02-10T09:30:00+00:00",
                "departure": "2026-02-10T10:30:00+00:00",
                "coords": [10, 20],
            }
        ],
    }
    parts = evidence.project(
        [original],
        {"version": 1, "links": {}, "splits": {evidence.fingerprint(original): split}},
    )
    assert [p["distance_km"] for p in parts] == [4, 8]
    assert sum(p["duration_seconds"] for p in parts) == 5400
    assert all(p["timeline_parent"] == "abc" for p in parts)
    spans = timeline.archive_stops(parts, empty, parse)[2]
    rows = list(
        timeline.stop_rows(
            spans, {p["trip_id"]: {} for p in parts}, [date(2026, 2, 10)], {}
        )
    )
    assert len(rows) == 3
    assert rows[1]["timeline"] and rows[1]["duration_seconds"] == 3600
    assert list(exports.records(rows, lambda d: d))[1][12] == "Google Timeline"
