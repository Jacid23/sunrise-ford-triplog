import { useMemo, useState } from "react";
import {
  placeCategories,
  duration,
  matches,
  maps,
  type Visit,
  type Host,
  type Snapshot,
} from "./model";
import { groupVisits, pointsFor, type Group } from "./locations";
export function History({ visits, host }: { visits: Visit[]; host: Host }) {
  const [q, search] = useState("");
  const [sort, order] = useState("newest");
  const time = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: host.timeZone,
  });
  const results = visits
    .filter((v) => matches(q, v.day, v.address, v.name))
    .sort((a, b) =>
      sort === "longest"
        ? (b.seconds || 0) - (a.seconds || 0)
        : (sort === "oldest" ? 1 : -1) *
          (Date.parse(a.time) - Date.parse(b.time)),
    );
  return (
    <section className="box">
      <h3>Trip history</h3>
      <p>
        {visits.filter((v) => v.side === "end").length} arrivals ·{" "}
        {duration(visits.reduce((s, v) => s + (v.seconds || 0), 0))} estimated
        on site
      </p>
      <div className="controls">
        <input
          aria-label="Search history"
          type="search"
          placeholder="Address or date"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Sort history"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="longest">Longest</option>
        </select>
      </div>
      <div className="history">
        {results.map((v, i) => (
          <button
            type="button"
            className="visit"
            key={v.time + i}
            onClick={() => host.navigate("timeline", { day: v.day })}
          >
            <strong>{time.format(new Date(v.time))}</strong>
            <span>
              {v.side === "end" ? "Arrival" : "Departure"} ·{" "}
              {v.via === "gps"
                ? "GPS"
                : v.via === "address"
                  ? "Address"
                  : v.via === "home"
                    ? "Home"
                    : v.via === "place"
                      ? "Saved place"
                      : "Name"}
              {v.seconds !== null ? " · " + duration(v.seconds) : ""}
            </span>
            <small>{v.address || v.coords?.join(", ")}</small>
          </button>
        ))}
        {!results.length && <p>No matching trips.</p>}
      </div>
      <small>
        Times use nearby arrivals and departures up to 24 hours apart. Select an
        entry to open the day.
      </small>
    </section>
  );
}
function LinkActions({ groups, host }: { groups: Group[]; host: Host }) {
  const points = pointsFor(groups);
  return (
    <>
      <button onClick={() => host.navigate("places", { points })}>
        Link known place
      </button>
      {!groups.some((g) => g.place) && (
        <button onClick={() => host.navigate("customers", { points })}>
          Link customer
        </button>
      )}
    </>
  );
}
export function Locations({ data, host }: { data: Snapshot; host: Host }) {
  const [q, search] = useState(""),
    [sort, order] = useState("visits"),
    [minutes, setMin] = useState("0"),
    [filter, setFilter] = useState("all");
  const groups = useMemo(() => groupVisits(data), [data]);
  const [picked, setPicked] = useState<string[]>([]);
  const selected = groups.filter((g) => picked.includes(g.key));
  const list = groups
    .filter(
      (g) =>
        matches(q, g.visit.name, g.search) &&
        (filter === "all" ||
          filter === g.category ||
          (filter === "known" && g.place) ||
          (filter === "customer" && g.visit.customer && !g.place)) &&
        g.longest >= Number(minutes) * 60,
    )
    .sort((a, b) =>
      sort === "recent"
        ? Date.parse(b.visit.time) - Date.parse(a.visit.time)
        : sort === "name"
          ? a.visit.name.localeCompare(b.visit.name)
          : sort === "longest"
            ? b.longest - a.longest
            : sort === "total"
              ? b.total - a.total
              : b.count - a.count,
    );
  return (
    <section className="box">
      <h2>Locations</h2>
      <p>
        {list.length} {list.length === 1 ? "destination" : "destinations"} ·
        Select stops to save them under one name. Time on site is estimated from
        consecutive trips.
      </p>
      <div className="controls">
        <input
          type="search"
          aria-label="Search locations"
          placeholder="Find a customer or address"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          value={filter}
          aria-label="Category"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All categories</option>
          <option value="unlinked">Unlinked</option>
          <option value="known">Known places</option>
          <option value="customer">Customers</option>
          {Object.entries(placeCategories).map(([k, n]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
        <select
          value={sort}
          aria-label="Sort locations"
          onChange={(e) => order(e.target.value)}
        >
          {Object.entries({
            visits: "Most visits",
            longest: "Longest stay",
            total: "Total time",
            recent: "Most recent",
            name: "Name",
          }).map(([k, n]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
        <label className="inline">
          Min stay (min)
          <input
            aria-label="Minimum stay in minutes"
            type="number"
            min="0"
            value={minutes}
            onChange={(e) => setMin(e.target.value)}
          />
        </label>
      </div>
      {!!selected.length && (
        <div className="controls picked">
          <strong aria-live="polite">{selected.length} selected</strong>
          <LinkActions host={host} groups={selected} />
          <button onClick={() => setPicked([])}>Clear selection</button>
        </div>
      )}
      {list.map((group) => {
        const { visit: v, key, count, total, longest, known, variants } = group;
        const linkable = !v.customer && !!(v.coords || v.street || v.business);
        return (
          <article className="destination" key={key}>
            <div>
              <label className="inline">
                {linkable && (
                  <input
                    type="checkbox"
                    aria-label={
                      "Select " +
                      v.name +
                      " " +
                      (v.street || v.address || v.coords?.join(", "))
                    }
                    checked={picked.includes(key)}
                    onChange={() =>
                      setPicked((prev) =>
                        prev.includes(key)
                          ? prev.filter((x) => x !== key)
                          : [...prev, key],
                      )
                    }
                  />
                )}
                <strong>{v.name}</strong>
              </label>
              {variants.size > 1 ? (
                <details>
                  <summary>{variants.size} linked addresses or points</summary>
                  {Array.from(variants, ([address, variant]) => (
                    <small key={address}>
                      {address} · {variant.count}
                    </small>
                  ))}
                </details>
              ) : (
                <small>{v.address || v.coords?.join(", ")}</small>
              )}
              {v.coords && (
                <a
                  href={maps(v.coords.join(","))}
                  target="_blank"
                  rel="noreferrer"
                >
                  Map ↗
                </a>
              )}
            </div>
            <div>
              {count} {count === 1 ? "arrival" : "arrivals"}
              <small>
                {known
                  ? duration(total) +
                    " total · " +
                    duration(longest) +
                    " longest"
                  : "Duration unknown"}
              </small>
            </div>
            <button onClick={() => host.navigate("timeline", { day: v.day })}>
              {v.day}
            </button>
            <div className="links">
              {v.customer ? (
                <button
                  onClick={() =>
                    host.navigate(group.place ? "places" : "customers", {
                      id: v.customer!,
                    })
                  }
                >
                  {group.place ? "View place" : "View customer"}
                </button>
              ) : linkable && !selected.length ? (
                <LinkActions groups={[group]} host={host} />
              ) : null}
            </div>
          </article>
        );
      })}
      {!list.length && <p>No destinations match these filters.</p>}
    </section>
  );
}
