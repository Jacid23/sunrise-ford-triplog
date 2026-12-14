import { useState } from "react";
import { blank, type Customer, type Stop } from "./model";

function addLocations(record: Customer, points: Stop[]) {
  const pins = record.timelineLocations.slice();
  const aliases = new Set(record.timelineAliases);
  for (const p of points) {
    if (p.coords) {
      const [latitude, longitude] = p.coords;
      if (
        !pins.some(
          (pin) => pin.latitude === latitude && pin.longitude === longitude,
        )
      ) {
        pins.push({
          latitude,
          longitude,
          radiusMeters: record.kind === "place" ? 30 : 100,
        });
      }
    }
    // Prefer a site-specific address to a chain name that could match many hotels.
    const alias = p.street || (!p.via ? p.name : "");
    if (alias && alias !== record.name) aliases.add(alias);
    if (p.via === "place" && p.name && p.name !== record.name)
      aliases.add(p.name);
  }
  return { ...record, timelineLocations: pins, timelineAliases: [...aliases] };
}

type Props = {
  suggestedId?: string;
  points: Stop[];
  place: boolean;
  records: Customer[];
  review: (record: Customer) => void;
  cancel: () => void;
};
export function LinkStops({
  points,
  place,
  records,
  review,
  cancel,
  suggestedId,
}: Props) {
  const home = records.find(
    (c) => c.timelineCategory === "home" || c.name.toLowerCase() === "home",
  );
  const homeStop = place && points.some((p) => p.via === "home");
  const existing = place && points.find((p) => p.via === "place");
  const [choice, select] = useState(
    homeStop
      ? home?.id || ":home"
      : (records.find((c) => c.id === suggestedId)?.id ??
          (existing
            ? records.find((c) => c.name === existing.name)?.id || ""
            : "")),
  );
  const noun = place ? "known place" : "customer";
  function prepare() {
    const chosen = records.find((c) => c.id === choice);
    const fresh = blank(place);
    if (choice === ":home") {
      fresh.name = "Home";
      fresh.timelineCategory = "home";
    } else if (choice === ":hotel") fresh.timelineCategory = "hotel";
    if (!fresh.name)
      fresh.name = existing ? existing.name || "" : points[0].name || "";
    review(addLocations(chosen || fresh, points));
  }
  return (
    <section className="box linking">
      <h3>
        {points.length === 1
          ? "Link this stop"
          : "Link " + points.length + " stops"}
      </h3>
      <div className="points">
        {points.map((p, i) => (
          <div key={i}>
            <strong>{p.street || p.address || p.name || "GPS point"}</strong>
            {p.coords && <small>{p.coords.join(", ")}</small>}
          </div>
        ))}
      </div>
      <div className="controls">
        <select
          aria-label={"Link to " + noun}
          value={choice}
          onChange={(e) => select(e.target.value)}
        >
          {!homeStop && <option value="">New {noun}</option>}
          {place && !home && <option value=":home">Home</option>}
          {place && !homeStop && <option value=":hotel">New hotel</option>}
          {records
            .filter((c) => !homeStop || c === home)
            .map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
        </select>
        <button className="primary" onClick={prepare}>
          Review matching rules
        </button>
        <button onClick={cancel}>Cancel</button>
      </div>
      <small>
        Check the suggested pins and addresses before saving. The same rules
        apply to past and future trips.
      </small>
    </section>
  );
}
