import { useState, type ReactNode } from "react";
import { blank, matches, type Customer, type Stop } from "./model";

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
  importer: ReactNode;
  busy: boolean;
  review: (record: Customer) => void;
  cancel: () => void;
};
export function LinkStops({
  points,
  place,
  records,
  importer,
  busy,
  review,
  cancel,
  suggestedId,
}: Props) {
  const home = records.find(
    (c) => c.timelineCategory === "home" || c.name.toLowerCase() === "home",
  );
  const homeStop = place && points.some((p) => p.via === "home");
  const existing = place && points.find((p) => p.via === "place");
  const [query, search] = useState("");
  const suggested = homeStop
    ? home?.id
    : suggestedId ||
      (existing && records.find((c) => c.name === existing.name)?.id);
  const noun = place ? "known place" : "customer";
  const plural = place ? "known places" : "customers";
  const eligible = homeStop ? (home ? [home] : []) : records;
  const results = eligible
    .filter((c) =>
      matches(
        query,
        c.name,
        c.contact,
        ...c.timelineAliases,
        ...c.businessProfiles.flatMap((p) => [p.name, p.address]),
      ),
    )
    .sort(
      (a, b) =>
        Number(b.id === suggested) - Number(a.id === suggested) ||
        a.name.localeCompare(b.name, undefined, {
          numeric: true,
          sensitivity: "base",
        }),
    );
  function create(category?: "home" | "hotel") {
    const fresh = blank(place);
    if (category === "home") {
      fresh.name = "Home";
      fresh.timelineCategory = "home";
    } else if (category === "hotel") fresh.timelineCategory = "hotel";
    if (!fresh.name)
      fresh.name = existing ? existing.name || "" : points[0].name || "";
    review(addLocations(fresh, points));
  }
  return (
    <div className="linking">
      <section className="box link-source">
        <div className="row">
          <h3>
            {points.length === 1
              ? "Link this stop"
              : "Link " + points.length + " stops"}
          </h3>
          <button type="button" disabled={busy} onClick={cancel}>
            Cancel
          </button>
        </div>
        <div className="points">
          {points.map((p, i) => (
            <div key={i}>
              <strong>{p.street || p.address || p.name || "GPS point"}</strong>
              {p.coords && <small>{p.coords.join(", ")}</small>}
            </div>
          ))}
        </div>
        {homeStop && <small>Home zone stops link to the Home record.</small>}
      </section>
      <section className="box link-picker" aria-label={"Link to " + noun}>
        <div className="row">
          <h2>Add to existing</h2>
          <small role="status">
            {results.length} {results.length === 1 ? noun : plural}
          </small>
        </div>
        {eligible.length > 0 ? (
          <>
            <input
              type="search"
              aria-label={"Search " + plural}
              placeholder="Name, address, contact or alias"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <div
              className="list"
              role="group"
              aria-label={"Existing " + plural}
            >
              {results.map((c) => {
                const count = c.timelineLocations.length;
                const detail =
                  c.businessProfiles.find((p) => p.address)?.address ||
                  c.timelineAliases[0] ||
                  c.contact;
                return (
                  <button
                    type="button"
                    className="person"
                    key={c.id}
                    disabled={busy}
                    onClick={() => review(addLocations(c, points))}
                  >
                    <i style={{ backgroundColor: c.color }} />
                    <span>
                      <strong>{c.name}</strong>
                      <small>
                        {detail && detail + " · "}
                        {count} {count === 1 ? "GPS pin" : "GPS pins"}
                      </small>
                    </span>
                    {suggested === c.id ? (
                      <b>Matched</b>
                    ) : (
                      <span className="forward" aria-hidden="true">
                        ›
                      </span>
                    )}
                  </button>
                );
              })}
              {!results.length && (
                <div className="row">
                  <p>No matching {plural}.</p>
                  <button type="button" onClick={() => search("")}>
                    Show all
                  </button>
                </div>
              )}
            </div>
            <small>
              Choose a {noun} to review the new pins and addresses before
              saving.
            </small>
          </>
        ) : (
          <>
            <p>
              {homeStop
                ? "No Home record yet."
                : "No saved " +
                  plural +
                  " yet. Import a directory or create one below."}
            </p>
            {importer}
          </>
        )}
        {(!homeStop || !home) && (
          <div className="controls create-destination">
            {!homeStop && (
              <button type="button" disabled={busy} onClick={() => create()}>
                + New {noun}
              </button>
            )}
            {place && !home && (
              <button
                type="button"
                disabled={busy}
                onClick={() => create("home")}
              >
                + New home
              </button>
            )}
            {place && !homeStop && (
              <button
                type="button"
                disabled={busy}
                onClick={() => create("hotel")}
              >
                + New hotel
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
