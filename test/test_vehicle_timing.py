"""Regression coverage for automatically timed van drives."""

import sys
import types
from datetime import datetime, timedelta
from importlib import import_module
from pathlib import Path
from types import SimpleNamespace

import pytest

pkg = types.ModuleType("van_clock_test")
pkg.__path__ = [
    str(Path(__file__).parents[1] / "custom_components" / "sunrise_ford_triplog")
]
sys.modules[pkg.__name__] = pkg
clock = import_module(".vehicle_timing", pkg.__name__)
visits = import_module(".visit_timeline", pkg.__name__)
parse = datetime.fromisoformat
start = parse("2026-01-01T08:00:00-05:00")


def test_source_selection_and_unknown_states():
    assert clock.paired_signals("device_tracker.phone") == {}
    signals = clock.paired_signals("device_tracker.fordpass_demo_tracker")
    assert signals == {
        "torque": "sensor.fordpass_demo_wheeltorquestatus",
        "connection": "sensor.fordpass_demo_deviceconnectivity",
    }
    for raw in (None, "unavailable", "unknown", "invalid"):
        assert clock.ignition(raw) is None
    assert clock.ignition("ON") and clock.ignition("off") is False


def parked():
    trip = SimpleNamespace(
        start_time=start.isoformat(),
        start_odometer=100,
        start_latitude=10,
        start_longitude=20,
        timing={},
    )
    state = {
        "torque": "off",
        "connection": "connected",
        "odometer": "100",
        "latitude": 10,
        "longitude": 20,
    }
    clock.begin(trip, state)
    state["connection"] = "disconnected"
    assert clock.observe(trip, state, start + timedelta(minutes=20))
    wake = start + timedelta(hours=6)
    state.update(
        connection="connected",
        connection_changed=wake,
        torque="on",
        torque_changed=wake,
        odometer_time=wake.isoformat(),
    )
    return trip, state, wake


def test_long_park_and_short_pause():
    trip, state, wake = parked()
    assert clock.observe(trip, state, wake)
    assert trip.start_time == wake.isoformat()
    assert trip.timing["ignition_on"] == start.isoformat()
    assert not clock.observe(trip, state, wake)
    clock.resume(trip, wake + timedelta(minutes=10), wake + timedelta(minutes=12))
    assert clock.elapsed(wake, wake + timedelta(hours=1), trip.timing) == 3480


@pytest.mark.parametrize(
    "override",
    [
        {"latitude": 10.1},
        {"odometer": "101"},
        {"odometer_time": None},
        {"odometer_time": start.isoformat()},
        {"connection": "disconnected"},
        {"torque": "unknown"},
        {"torque_changed": start},
        {"connection_changed": start},
    ],
)
def test_uncorroborated_sleep_never_changes_the_clock(override):
    trip, state, wake = parked()
    clock.observe(trip, {**state, **override}, wake)
    assert trip.start_time == start.isoformat()


def test_movement_before_sleep_cannot_be_erased():
    trip, state, wake = parked()
    clock.observe(trip, {**state, "longitude": 21}, wake)
    assert not clock.observe(trip, state, wake)
    assert trip.start_time == start.isoformat()


def test_clock_change_and_recovery():
    a = parse("2026-03-08T01:30:00-05:00")
    b = parse("2026-03-08T03:30:00-04:00")
    assert clock.elapsed(a, b, {}) == 3600
    assert clock.edge_time(b, a.isoformat()) == b
    assert clock.edge_time(b, a.isoformat(), start) == a
    assert clock.edge_time(a, b.isoformat()) == a


def test_adjacent_lots_need_the_same_site_and_unchanged_mileage():
    before = {"end_odometer": 110, "end_latitude": 10, "end_longitude": 20}
    after = {
        "start_odometer": 110,
        "start_latitude": 10.003,
        "start_longitude": 20,
        "timing": {"version": 1},
    }
    office = SimpleNamespace(resolve=lambda *_: {"id": "one"})
    separate = SimpleNamespace(resolve=lambda pt, *_: {"id": str(pt)})
    assert visits.same_visit(before, after, 90000, office)
    assert not visits.same_visit(before, after, 90000, separate)
    assert not visits.same_visit(
        before, {**after, "start_odometer": 111}, 90000, office
    )
    assert not visits.same_visit(before, {**after, "timing": None}, 90000, office)
    assert not visits.same_visit(
        before, {**after, "start_latitude": 10.01}, 90000, office
    )
