"""Export a private customer-only import file from BasementUI. No db writes."""

from pathlib import Path
from contextlib import closing
import argparse
import json
import sqlite3


def extract(path):
    if path.suffix.lower() == ".json":
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    else:
        with closing(
            sqlite3.connect(path.resolve().as_uri() + "?mode=ro", uri=True)
        ) as db:
            data = json.loads(db.execute("SELECT data FROM timeline").fetchone()[0])
    result = []
    for row in data["customers"]:
        record = {
            k: row[k]
            for k in (
                "id",
                "name",
                "contact",
                "notes",
                "color",
                "timelineAliases",
                "timelineLocations",
                "timelineCategory",
                "timelineContext",
            )
            if k in row
        }
        record["businessProfiles"] = [
            {
                k: p.get(k) or ""
                for k in (
                    "name",
                    "address",
                    "phone",
                    "category",
                    "mapsUrl",
                    "website",
                    "placeId",
                    "currentHours",
                )
            }
            for p in row.get("businessProfiles", [])
            if p
        ]
        # A customer-assigned stationary work visit is an anchor, never a driving fix.
        if not record.get("timelineLocations"):
            fixes = [
                e["location"]
                for e in data.get("events", [])
                if e.get("customerId") == row["id"]
                and e.get("category") == "work"
                and e.get("location")
                and e.get("vehicleId") != "kia"
            ]
            if len(fixes) == 1:
                record["timelineLocations"] = [
                    {
                        "latitude": fixes[0]["latitude"],
                        "longitude": fixes[0]["longitude"],
                        "radiusMeters": 120,
                    }
                ]
                print("Added 120 m pin from assigned work stop for", row["name"])
        result.append(record)
    return {"customers": result}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    output = extract(args.source)
    with args.destination.open("x", encoding="utf-8") as file:
        json.dump(output, file, ensure_ascii=False, indent=2)
    print("Exported", len(output["customers"]), "customers. Keep this file private.")
