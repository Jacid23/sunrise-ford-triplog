"""Offline coverage for customer CRUD, GPS conflicts and visit derivation."""

import copy
from datetime import datetime
import importlib
from pathlib import Path
import sys
import types
import unittest

pkg = types.ModuleType("triplog_directory_test")
pkg.__path__ = [
    str(
        Path(__file__).resolve().parents[1]
        / "custom_components"
        / "sunrise_ford_triplog"
    )
]
sys.modules[pkg.__name__] = pkg
mod = importlib.import_module(".customers", pkg.__name__)
visits = importlib.import_module(".customer_visits", pkg.__name__).visit_history


def record(name="East", lat=41.0, alias="Service Bay"):
    return dict(
        name=name,
        timelineAliases=[alias],
        timelineLocations=[dict(latitude=lat, longitude=-71.0, radiusMeters=150)],
    )


class TestDirectory(unittest.TestCase):
    def test_home_links_addresses_coordinates_and_zone_to_a_single_id(self):
        home = dict(
            kind="place",
            name="My house",
            timelineCategory="home",
            timelineAliases=["12 Example Street, Northport", "16 Example"],
            timelineLocations=[
                dict(latitude=1, longitude=2, radiusMeters=20),
                dict(latitude=1, longitude=3, radiusMeters=20),
            ],
        )
        rows = mod.change([], "save", home)
        self.assertEqual(rows[0]["timelineContext"], "personal")
        directory = mod.Directory(rows, home=dict(latitude=5, longitude=6, radius=30))
        for coords, label, fields in [
            (None, "Home", {}),
            ((5, 6), "Unlabeled", {}),
            ((1, 2), "", {}),
            ((1, 3), "GPS 1, 3", {}),
            (None, "12, Example St, Northport, State", {}),
            (
                None,
                "Example Street 12",
                dict(road="Example Street", house_number="12", city="Northport"),
            ),
            (None, "16 Example St", {}),
        ]:
            result = directory.resolve(coords, label, fields)
            self.assertEqual(result["id"], rows[0]["id"])
            self.assertEqual(result["kind"], "place")
        self.assertIsNone(directory.resolve(None, "12 Example Street, Southport", {}))
        self.assertIsNone(directory.resolve((1, 2), "Another business", {}))
        with self.assertRaises(ValueError):
            mod.change(rows, "save", dict(home, name="Duplicate house"))

    def test_hotel_add_a_pin_then_delete_keeps_customer(self):
        records = mod.change(
            self.customers,
            "save",
            dict(kind="place", name="Inn", timelineCategory="hotel"),
        )
        hotel = records[-1]
        pin = dict(latitude=2, longitude=3, radiusMeters=15)
        edited = mod.change(
            records,
            "save",
            dict(hotel, timelineLocations=[pin], timelineAliases=["Inn annex"]),
        )
        self.assertEqual(
            mod.Directory(edited).resolve((2, 3), "", {})["id"], hotel["id"]
        )
        self.assertEqual(
            mod.Directory(edited).resolve(None, "Inn annex", {})["id"], hotel["id"]
        )
        self.assertEqual(mod.change([], "import", edited), edited)
        self.assertEqual(mod.change(edited, "delete", hotel["id"]), self.customers)
        self.assertNotIn("kind", self.first)

    def test_two_address_aliases_for_one_customer(self):
        records = mod.change(
            [],
            "save",
            dict(
                name="Depot",
                timelineAliases=["11 Example Rd", "33 Example Avenue, Northport"],
            ),
        )
        directory = mod.Directory(records)
        for address in ("11, Example Road, Northport", "33 Example Ave, Northport"):
            self.assertEqual(
                directory.resolve(None, address, {})["id"], records[0]["id"]
            )
        self.assertIsNone(directory.resolve(None, "33 Example Ave, Southport", {}))

    def setUp(self):
        self.customers = mod.change([], "save", record())
        self.first = self.customers[0]

    def test_crud_retains_id_and_skips_existing_on_import(self):
        updated = mod.change(
            self.customers, "save", dict(self.first, name="East Office")
        )
        self.assertEqual(mod.change(updated, "import", self.customers), updated)
        self.assertEqual(updated[0]["id"], self.first["id"])
        self.assertEqual(mod.change(updated, "delete", self.first["id"]), [])
        self.assertEqual(self.first["name"], "East")

    def test_validation_before_merge(self):
        for lat in (float("nan"), True, -91, None):
            with self.assertRaises(ValueError):
                mod.change(
                    self.customers, "import", [record("West"), record("Far", lat)]
                )
        self.assertEqual(len(self.customers), 1)
        with self.assertRaises(ValueError):
            mod.change(self.customers, "save", record("EAST!"))
        with self.assertRaises(ValueError):
            mod.change(self.customers, "save", dict(record("Third"), id="deleted"))
        with self.assertRaises(ValueError):
            mod.change(self.customers, "save", dict(record("Third"), color="red;"))

    def test_common_alias_needs_gps(self):
        group = mod.Directory(mod.change(self.customers, "save", record("South", 38.0)))
        self.assertIsNone(group.resolve(None, "Service Bay", {}))
        self.assertEqual(
            group.resolve((38.0, -71.0), "Service Bay", {})["name"], "South"
        )

    def test_near_tie_and_stronger_alias(self):
        group = mod.Directory(
            mod.change(self.customers, "save", record("West", 41.00001, "Bay 2"))
        )
        self.assertIsNone(group.resolve((41.0, -71.0), "", {}))
        self.assertEqual(
            group.resolve((41.0, -71.0), "Bay 2, Example Road", {})["name"], "West"
        )

    def test_named_neighbor_and_home(self):
        group = mod.Directory(self.customers)
        self.assertIsNone(group.resolve((41.0, -71.0), "Another business, 47 Main", {}))
        self.assertEqual(group.resolve((41.0, -71.0), "Home", {})["via"], "home")
        self.assertEqual(group.resolve((41.0, -71.0), "47 Main St", {})["via"], "gps")
        self.assertEqual(group.resolve(None, "SERVICE-BAY", {})["via"], "alias")
        self.assertIsNone(group.resolve((41.003, -71.0), "", {}))

    def test_multiple_pins_and_address_coordinates(self):
        row = record()
        row["timelineLocations"].append(
            dict(latitude=44.0, longitude=-71.0, radiusMeters=60)
        )
        group = mod.Directory(mod.change([], "save", row))
        for lat in (41.0, 44.0):
            args = mod.endpoint(
                {"end_address": {"latitude": lat, "longitude": -71.0}}, "end"
            )
            self.assertEqual(group.resolve(*args)["name"], "East")

    def test_visit_is_derived_without_writes(self):
        group = mod.Directory(self.customers)
        first = dict(
            start_time="2026-01-10T08:00:00-05:00",
            end_time="2026-01-10T08:30:00-05:00",
            end_latitude=41.0,
            end_longitude=-71.0,
        )
        second = dict(
            start_time="2026-01-10T09:30:00-05:00",
            end_time="2026-01-10T10:00:00-05:00",
            start_latitude=41.0,
            start_longitude=-71.0,
        )
        trips = [second, first]
        before = copy.deepcopy(trips)
        result = visits(trips, group, datetime.fromisoformat)
        self.assertEqual(trips, before)
        self.assertEqual(len(result), 2)
        self.assertEqual(result[0]["seconds"], 3600)
        self.assertEqual(result[0]["customer"], self.first["id"])
        self.assertIsNone(
            visits(trips, mod.Directory([]), datetime.fromisoformat)[0]["customer"]
        )
        second["start_time"] = "2026-01-12T09:30:00-05:00"
        self.assertIsNone(visits(trips, group, datetime.fromisoformat)[0]["seconds"])
