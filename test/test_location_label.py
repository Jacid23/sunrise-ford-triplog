"""Compact location labels for the Triplog panel.

  python -m pytest test/test_location_label.py -v
"""
from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

_PATH = Path(__file__).resolve().parents[1] / "custom_components" / "sunrise_ford_triplog" / "location_label.py"
_SPEC = importlib.util.spec_from_file_location("ft_location_label", _PATH)
label = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(label)
short = label.short_location

UZNACH = (
    "Migros, 4, Wiesentalstrasse, Uznaberg, Uznach, Wahlkreis See-Gaster, "
    "St. Gallen, 8730, Schweiz / Suisse / Svizzera / Svizra"
)
SCHAENIS = (
    "Säumergutstrasse, Rathausplatz, Schänis, Wahlkreis See-Gaster, "
    "St. Gallen, 8718, Schweiz / Suisse / Svizzera / Svizra"
)


class ShortLocationTests(unittest.TestCase):
    def test_us_address_number_state_and_zip(self):
        address = dict(road="Example Ave Unit 9", house_number="14B", postcode="01234-5678",
                       city="City of Exampleton", state="Massachusetts", country="United States")
        self.assertEqual(label.us_address(address), "14B Example Ave Unit 9, Exampleton, MA 01234-5678")
        self.assertEqual(label.us_address(address, "\n"), "14B Example Ave Unit 9\nExampleton, MA 01234-5678")
        self.assertEqual(label.us_address({"city": "Exampleton", "state": "MA"}), "Exampleton, MA")
        self.assertIsNone(label.us_address({"city": "Berlin", "country": "Germany"}))
        self.assertIsNone(label.us_address({"country": "USA", "state": "MA"}))

    def test_us_location_without_structured_fields(self):
        text = "Inn, 42, Main Road, Midtown, Village of Exampleton, Test County, New York, 10101, United States"
        self.assertEqual(short(text), "Inn, 42 Main Road, Exampleton, NY 10101")
        self.assertEqual(short(short(text)), short(text))

    def test_short_labels_unchanged(self):
        for text in ("Home", "Zuhause", "Wiesentalstrasse 4, 8730 Uznach", "IONITY, A1, 8000 Zürich"):
            with self.subTest(text=text):
                self.assertEqual(short(text, "fallback"), text)

    def test_field_strings_from_2026_12_12(self):
        self.assertEqual(short(UZNACH), "Migros, Wiesentalstrasse 4, 8730 Uznach")
        self.assertEqual(short(SCHAENIS), "Säumergutstrasse, 8718 Schänis")

    def test_condensed_label_preferred_over_fallback_when_city_known(self):
        self.assertEqual(
            short(UZNACH, "Wiesentalstrasse 4, 8730 Uznach"),
            "Migros, Wiesentalstrasse 4, 8730 Uznach",
        )

    def test_fallback_used_when_city_unknown(self):
        munich = "12, Marienplatz, Altstadt, München, Oberbayern, Bayern, 80331, Deutschland"
        self.assertEqual(short(munich, "Marienplatz 12, 80331 München"), "Marienplatz 12, 80331 München")
        self.assertEqual(short(munich), "Marienplatz 12, 80331")

    def test_german_district(self):
        # Nominatim puts the house number before the road.
        text = "5, Hauptstraße, Musterdorf, Landkreis Rosenheim, Bayern, 83022, Deutschland"
        self.assertEqual(short(text), "Hauptstraße 5, 83022 Musterdorf")

    def test_empty_values(self):
        for text in (None, "", "   "):
            with self.subTest(text=text):
                self.assertIsNone(short(text))
        self.assertEqual(short(None, "Home"), "Home")

    def test_never_longer_than_input(self):
        for text in (UZNACH, SCHAENIS):
            self.assertLess(len(short(text)), len(text))


if __name__ == "__main__":
    unittest.main()
