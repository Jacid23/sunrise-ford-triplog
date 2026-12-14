import { useMemo, useState } from "react";
import {
  categories,
  duration,
  matches,
  maps,
  type Visit,
  type Host,
  type Snapshot,
} from "./model";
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
              {v.via === "gps" ? "GPS" : "Name"}
              {v.seconds !== null ? " · " + duration(v.seconds) : ""}
            </span>
            <small>{v.address}</small>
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
type Group = {
  visit: Visit;
  count: number;
  total: number;
  longest: number;
  known: number;
  category: string;
};
export function Locations({ data, host }: { data: Snapshot; host: Host }) {
  const [q, search] = useState(""),
    [sort, order] = useState("visits"),
    [minutes, setMin] = useState("0"),
    [filter, setFilter] = useState("all");
  const groups = useMemo(() => {
    const customers = new Map(data.customers.map((c) => [c.id, c]));
    const places = new Map<string, Group>();
    for (const v of data.visits) {
      if (v.side !== "end") continue;
      const key =
        v.customer ||
        v.address.toLowerCase() +
          (v.coords && (!v.address || v.name === v.address)
            ? v.coords.map((n) => n.toFixed(3)).join(",")
            : "");
      const category =
        customers.get(v.customer || "")?.timelineCategory || "unlinked";
      const g = places.get(key) || {
        visit: v,
        count: 0,
        total: 0,
        longest: 0,
        known: 0,
        category,
      };
      g.count++;
      g.total += v.seconds || 0;
      g.longest = Math.max(g.longest, v.seconds || 0);
      if (v.seconds !== null) g.known++;
      if (Date.parse(v.time) > Date.parse(g.visit.time)) g.visit = v;
      places.set(key, g);
    }
    return Array.from(places.values());
  }, [data]);
  const list = groups
    .filter(
      (g) =>
        matches(q, g.visit.name, g.visit.address) &&
        (filter === "all" || filter === g.category) &&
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
        {list.length} destinations · Grouped by customer or address. Time on
        site is estimated from consecutive trips.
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
          {Object.entries(categories).map(([k, n]) => (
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
      {list.map(({ visit: v, count, total, longest, known }, i) => (
        <article className="destination" key={i}>
          <div>
            <strong>{v.name}</strong>
            <small>{v.address}</small>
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
                ? duration(total) + " total · " + duration(longest) + " longest"
                : "Duration unknown"}
            </small>
          </div>
          <button onClick={() => host.navigate("timeline", { day: v.day })}>
            {v.day}
          </button>
          {v.customer ? (
            <button
              onClick={() => host.navigate("customers", { id: v.customer! })}
            >
              View customer
            </button>
          ) : v.coords && v.via !== "home" && v.via !== "place" ? (
            <button
              onClick={() =>
                host.navigate("customers", {
                  coords: v.coords!,
                  address: v.address,
                  name: v.business,
                })
              }
            >
              Link customer
            </button>
          ) : null}
        </article>
      ))}
      {!list.length && <p>No destinations match these filters.</p>}
    </section>
  );
}
