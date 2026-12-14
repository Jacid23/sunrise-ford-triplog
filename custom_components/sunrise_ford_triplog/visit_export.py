"""Numeric, arrival-date exports for the selected vehicle and calendar period."""

import csv
from base64 import b64encode
from collections import defaultdict
from datetime import datetime
from io import BytesIO, StringIO

from .visit_timeline import KM_PER_MILE

HEADERS = [
    "Type",
    "Place",
    "Category",
    "Start",
    "End",
    "Normal hours",
    "Off hours",
    "Visit hours",
    "Driving hours",
    "Miles",
    "From",
    "To",
    "Status",
    "Address",
    "Notes",
    "ID",
]


def decimal(seconds):
    return seconds / 3600 if seconds is not None else None


def records(rows, local):
    def stamp(text):
        return (
            local(datetime.fromisoformat(text)).replace(tzinfo=None) if text else None
        )

    for r in rows:
        if r.get("continuation"):
            continue
        if r["type"] == "stop":
            info = r.get("details") or {}
            match = r["match"]
            category = match.get("category") or match.get("via") or "Unlinked"
            if match.get("kind") == "customer":
                category = "Customer"
            state = (
                "Complete"
                if r["duration_seconds"] is not None
                else ("Missing departure" if r["arrival"] else "Missing arrival")
            )
            yield [
                "Visit",
                r["name"],
                category,
                stamp(r["arrival"]),
                stamp(r["departure"]),
                decimal(r["normal_seconds"]),
                decimal(r["off_seconds"]),
                decimal(r["duration_seconds"]),
                None,
                None,
                None,
                None,
                "Google Timeline"
                if r.get("timeline") and state == "Complete"
                else "Estimated departure · Ford"
                if r.get("estimated_departure") and state == "Complete"
                else state,
                r["address"],
                info.get("note"),
                r["visit_id"],
            ]
        elif r["type"] == "trip":

            def label(side, r=r):
                return (
                    (r.get(side + "_match") or {}).get("name")
                    or r.get(side + "_business")
                    or r.get(side + "_location")
                )

            km = r.get("distance_km")
            yield [
                "Drive",
                None,
                None,
                stamp(r["start_time"]),
                stamp(r["end_time"]),
                None,
                None,
                None,
                decimal(r.get("duration_seconds")),
                km / KM_PER_MILE if km is not None else None,
                label("start"),
                label("end"),
                "Google Timeline · estimated leg miles"
                if r.get("timeline")
                else "Estimated departure · Ford"
                if r.get("parked_start")
                else "Ignition-off pauses excluded"
                if r.get("pause_seconds")
                else "Review nearby drive"
                if r.get("review")
                else "Complete"
                if r.get("end_time")
                else "Missing end",
                None,
                None,
                r["trip_id"],
            ]


def csv_bytes(data):
    stream = StringIO(newline="")
    writer = csv.writer(stream)

    def safe(cell):
        if isinstance(cell, datetime):
            return cell.isoformat(sep=" ")
        if isinstance(cell, str) and cell.lstrip().startswith(("=", "+", "-", "@")):
            return "'" + cell
        return cell

    writer.writerow(HEADERS)
    writer.writerows([safe(c) for c in record] for record in data)
    return stream.getvalue().encode("utf-8-sig")


def workbook(data, dates):
    from xlsxwriter import Workbook

    stream = BytesIO()
    options = {
        "in_memory": True,
        "strings_to_formulas": False,
        "strings_to_urls": False,
    }
    with Workbook(stream, options) as book:
        heading = book.add_format(
            {
                "bold": True,
                "font_color": "white",
                "bg_color": "#17384C",
                "valign": "vcenter",
            }
        )
        number = book.add_format({"num_format": "0.00"})
        date = book.add_format({"num_format": "mmm d, yyyy h:mm:ss AM/PM"})
        total = book.add_format(
            {"num_format": "0.00", "bold": True, "bg_color": "#D5F3EC"}
        )
        summary = book.add_worksheet("Summary")
        log = book.add_worksheet("Activity")
        for sheet in (summary, log):
            sheet.hide_gridlines(2)
            sheet.set_landscape()
            sheet.fit_to_pages(1, 0)
        log.freeze_panes(1, 2)
        log.set_row(0, 26)
        log.write_row(0, 0, HEADERS, heading)
        for i, width in enumerate(
            [11, 35, 17, 29, 29, 16, 15, 15, 16, 12, 35, 35, 22, 45, 35, 34]
        ):
            log.set_column(i, i, width)
        groups = defaultdict(list)
        for i, row in enumerate(data, 1):
            for j, value in enumerate(row):
                log.write(
                    i,
                    j,
                    value,
                    date if j in (3, 4) else number if 5 <= j <= 9 else None,
                )
            if row[0] == "Visit" and row[7] is not None:
                groups[row[2], row[1]].append(row)
        if data:
            log.autofilter(0, 0, len(data), len(HEADERS) - 1)
        summary.set_column(0, 0, 38)
        summary.set_column(1, 6, 18)
        summary.merge_range(
            "A1:G1", "Triplog   /   " + dates[0] + "   –   " + dates[-1], heading
        )
        summary.set_row(0, 30)
        summary.merge_range(
            "A2:G2",
            "Full visits count on arrival. Customer totals exclude personal places and incomplete visits.",
        )
        summary.merge_range(
            "A3:G3",
            "Normal hours are weekdays 9 AM–5 PM local time. Values display two decimals with no billing rounding.",
        )
        summary.write_row(
            4,
            0,
            [
                "Period",
                "Visits",
                "Normal hours",
                "Off hours",
                "Visit hours",
                "Driving hours",
                "Miles",
            ],
            heading,
        )
        complete = [r for r in data if r[7] is not None]
        customers = [r for r in complete if r[2] == "Customer"]
        for n, label, items in [
            (5, "Customer visits", customers),
            (6, "All visits including personal", complete),
        ]:
            summary.write(n, 0, label)
            summary.write(n, 1, len(items))
            for j in range(3):
                summary.write(n, j + 2, sum(r[j + 5] for r in items), total)
        summary.write(7, 0, "All drives")
        for j in (8, 9):
            summary.write(7, j - 3, sum(r[j] or 0 for r in data), total)
        summary.write_row(
            9,
            0,
            ["Name", "Category", "Visits", "Normal hours", "Off hours", "Visit hours"],
            heading,
        )
        for i, ((category, name), items) in enumerate(sorted(groups.items()), 10):
            summary.write_row(i, 0, [name, category, len(items)])
            summary.write_row(
                i, 3, [sum(r[j] for r in items) for j in (5, 6, 7)], number
            )
        summary.freeze_panes(10, 1)
    return stream.getvalue()


def export_period(rows, dates, kind, local):
    data = list(records(rows, local))
    blob = csv_bytes(data) if kind == "csv" else workbook(data, dates)
    return {
        "file": b64encode(blob).decode("ascii"),
        "name": f"Triplog-{dates[0]}-{dates[-1]}.{kind}",
    }
