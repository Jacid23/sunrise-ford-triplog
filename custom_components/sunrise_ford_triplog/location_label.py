"""Short, readable location labels for the Triplog panel.

Journey items store the full reverse-geocoded display name, for example
"Migros, 4, Wiesentalstrasse, Uznaberg, Uznach, Wahlkreis See-Gaster,
St. Gallen, 8730, Schweiz / Suisse / Svizzera / Svizra". The panel shows
the compact form "Migros, Wiesentalstrasse 4, 8730 Uznach" instead.
Stored data is not changed.
"""

from __future__ import annotations

import re

_POSTCODE = re.compile(r"^(?:[A-Z]{1,2}-)?\d{4,5}$")
_HOUSE_NUMBER = re.compile(r"^\d+[a-zA-Z]?(?:[-/]\d+[a-zA-Z]?)?$")
# Administrative areas between the municipality and the state.
_DISTRICT_PREFIXES = (
    "wahlkreis", "bezirk", "landkreis", "kreis", "district", "verwaltungs",
    "regierungsbezirk", "amt ", "canton", "kanton", "arrondissement",
    "distretto", "powiat", "gmina",
)
_COUNTRIES = {
    "schweiz", "suisse", "svizzera", "switzerland", "deutschland", "germany",
    "österreich", "austria", "italia", "italy", "france", "liechtenstein",
    "nederland", "belgique", "belgië", "polska", "united kingdom",
}

# A label with at most this many comma-separated parts is already short
# (for example "Home" or "Wiesentalstrasse 4, 8730 Uznach").
_MAX_SHORT_PARTS = 3

_US_STATES = dict(
    line.split(":") for line in """
Alabama:AL|Alaska:AK|Arizona:AZ|Arkansas:AR|California:CA|Colorado:CO
Connecticut:CT|Delaware:DE|District of Columbia:DC|Florida:FL|Georgia:GA
Hawaii:HI|Idaho:ID|Illinois:IL|Indiana:IN|Iowa:IA|Kansas:KS|Kentucky:KY
Louisiana:LA|Maine:ME|Maryland:MD|Massachusetts:MA|Michigan:MI|Minnesota:MN
Mississippi:MS|Missouri:MO|Montana:MT|Nebraska:NE|Nevada:NV|New Hampshire:NH
New Jersey:NJ|New Mexico:NM|New York:NY|North Carolina:NC|North Dakota:ND
Ohio:OH|Oklahoma:OK|Oregon:OR|Pennsylvania:PA|Rhode Island:RI|South Carolina:SC
South Dakota:SD|Tennessee:TN|Texas:TX|Utah:UT|Vermont:VT|Virginia:VA
Washington:WA|West Virginia:WV|Wisconsin:WI|Wyoming:WY|Puerto Rico:PR
Guam:GU|American Samoa:AS|Northern Mariana Islands:MP|United States Virgin Islands:VI
""".strip().replace("\n", "|").split("|")
)
_US_COUNTRIES = {"us", "usa", "united states", "united states of america"}
_ZIP = re.compile(r"\d{5}(?:-\d{4})?")


def municipality(city: str) -> str:
    """Remove administrative prefixes from US geocoder results."""
    return re.sub(r"^(?:City|Town|Village) of\s+", "", city.strip(), flags=re.I)


def us_address(fields: dict, separator: str = ", ") -> str | None:
    """Format structured US endpoints, retaining leading zeroes and unit numbers."""
    country = str(fields.get("country_code") or fields.get("country") or "").strip().lower()
    state = str(fields.get("state") or "").strip()
    code = _US_STATES.get(state.title(), state.upper())
    if country and country not in _US_COUNTRIES:
        return None
    if not country and code not in _US_STATES.values():
        return None
    road = str(fields.get("road") or "").strip()
    number = str(fields.get("house_number") or "").strip()
    street = f"{number} {road}".strip() if road else ""
    city = municipality(fields.get("city") or fields.get("town") or fields.get("village") or "")
    if not street and not city:
        return None
    region = code if code in _US_STATES.values() else state
    postcode = str(fields.get("postcode") or "").strip()
    locality = ", ".join(filter(None, (city, f"{region} {postcode}".strip())))
    return separator.join(filter(None, (street, locality)))


def _us_label(parts: list[str]) -> str | None:
    """Handle older string-only Nominatim journey entries."""
    if parts[-1].lower() not in _US_COUNTRIES:
        return None
    parts = parts[:-1]
    postcode = parts.pop() if parts and _ZIP.fullmatch(parts[-1]) else ""
    if not parts or _US_STATES.get(parts[-1].title(), parts[-1].upper()) not in _US_STATES.values():
        return None
    state = parts.pop()
    if parts and parts[-1].lower().endswith((" county", " parish", " borough")):
        parts.pop()
    city = parts.pop() if parts else ""
    number = next((i for i, p in enumerate(parts[:3]) if _HOUSE_NUMBER.fullmatch(p)), None)
    fields = {"city": city, "state": state, "postcode": postcode}
    if number is not None and number + 1 < len(parts):
        fields.update(house_number=parts[number], road=parts[number + 1])
    elif parts:
        fields["road"] = parts[0]
    address = us_address(fields)
    if address and number:
        return f"{parts[0]}, {address}"
    return address


def _is_country(part: str) -> bool:
    return "/" in part or part.lower() in _COUNTRIES


def _is_district(part: str) -> bool:
    return part.lower().startswith(_DISTRICT_PREFIXES)


def short_location(text: str | None, fallback: str | None = None) -> str | None:
    """Return a compact label for a stored location string.

    Short labels are returned unchanged. Long reverse-geocoded names are
    condensed to place name, street and postcode/city. When the municipality
    cannot be recognised, ``fallback`` (for example the trip's compact
    address) is used if given.
    """

    if not isinstance(text, str) or not text.strip():
        return fallback or None
    parts = [part.strip() for part in text.split(",") if part.strip()]
    if not parts:
        return fallback or None
    if us := _us_label(parts):
        return us
    if re.fullmatch(r"[A-Z]{2} \d{5}(?:-\d{4})?", parts[-1]):
        return text.strip()
    if len(parts) <= _MAX_SHORT_PARTS:
        return text.strip()

    parts = [part for part in parts if not _is_country(part)]
    if not parts:
        return fallback or text.strip()
    postcode = next((part for part in parts if _POSTCODE.match(part)), None)

    # Municipality: the part right before the first district-like entry.
    city = None
    for index, part in enumerate(parts):
        if _is_district(part) and index > 0:
            city = parts[index - 1]
            break

    name = None
    street = None
    number_index = next(
        (index for index, part in enumerate(parts[:3]) if _HOUSE_NUMBER.match(part)),
        None,
    )
    if number_index is not None and number_index + 1 < len(parts):
        street = f"{parts[number_index + 1]} {parts[number_index]}"
        if number_index > 0:
            name = parts[0]
    elif not _POSTCODE.match(parts[0]):
        street = parts[0]

    if city is None and fallback:
        return fallback
    place = " ".join(part for part in (postcode, city) if part) or None
    label = ", ".join(part for part in (name, street, place) if part)
    return label or text.strip()
