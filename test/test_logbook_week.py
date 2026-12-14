"""Exercise the logbook query offline with a simulated HA local time zone."""

import ast
import asyncio
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock


def test_local_week():
    source = (
        Path(__file__).parents[1] / "custom_components/sunrise_ford_triplog/panel.py"
    )
    tree = ast.parse(source.read_text("utf-8"))
    command = next(
        node for node in tree.body if getattr(node, "name", "") == "async_logbook"
    )
    command.decorator_list = []
    trips = [
        {"trip_id": str(i), "start_time": stamp}
        for i, stamp in enumerate(
            [
                "2025-12-28T04:59:59+00:00",
                "2025-12-28T05:00:00+00:00",
                "2026-01-04T04:59:59+00:00",
                "2026-01-04T05:00:00+00:00",
            ]
        )
    ]
    local = timezone(timedelta(hours=-5))
    archive = AsyncMock(return_value=trips)
    runtime = dict(
        history=SimpleNamespace(get_all_trips=archive),
        journey_storage=SimpleNamespace(get_all_journeys=AsyncMock(return_value=[])),
    )
    hass = SimpleNamespace(data={"test": {"car": runtime}})
    env = dict(
        CONF_ODOMETER="odometer",
        timeline_trips=lambda hass, history: history.get_all_trips(),
        archive_stops=lambda trips, *_: (trips, [], []),
        stop_rows=lambda *_: [],
        normalize_distance=lambda *_: None,
        review_drive=lambda *_: False,
        adjacent_days=lambda *_: None,
        date=date,
        timedelta=timedelta,
        DOMAIN="test",
        dt_util=SimpleNamespace(
            now=datetime.now, as_local=lambda t: t.astimezone(local)
        ),
        _vehicles=lambda h: {"car": "Vehicle"},
        _vehicle_picture_entity=lambda *args: None,
        store_for=lambda h: SimpleNamespace(read=AsyncMock(return_value={})),
        directory_for=lambda *args: SimpleNamespace(resolve=lambda *args: None),
        _timestamp=lambda value: datetime.fromisoformat(value) if value else None,
        trip_endpoint=lambda *args: (None, "", {}),
        named_business=lambda *args: False,
        street_address=lambda *args: "",
        short_location=lambda x: x,
        us_address=lambda x: None,
    )
    exec(compile(ast.Module(body=[command], type_ignores=[]), str(source), "exec"), env)
    results = []
    conn = SimpleNamespace(send_result=lambda i, r: results.append(r))
    for period in ("week", "day"):
        asyncio.run(
            env["async_logbook"](
                hass, conn, dict(id=1, date="2026-01-01", period=period)
            )
        )
    week, day = results
    assert len(week["days"]) == 7
    assert [(r["trip_id"], r["day"]) for r in week["rows"]] == [
        ("1", "2025-12-28"),
        ("2", "2026-01-03"),
    ]
    assert day["days"] == ["2026-01-01"]
    assert not day["rows"]
    assert archive.await_count == 2
