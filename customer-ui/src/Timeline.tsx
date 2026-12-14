import { createRoot } from "react-dom/client";
import { createElement, useRef, type CSSProperties } from "react";
import type { Stop, Target } from "./model";
import styles from "./timeline.css?inline";

type Match = {
  id?: string;
  name?: string;
  kind?: string;
  category?: string;
  color?: string;
  via?: string;
};
type Fix = {
  location?: string;
  coords?: Stop["coords"];
  business?: string;
  street?: string;
  match?: Match;
};
type Base = {
  timeline?: boolean;
  day: string;
  start_time: string;
  duration_seconds: number | null;
};
type Visit = Base & {
  estimated_departure?: boolean;
  type: "stop";
  visit_id: string;
  name: string;
  address: string;
  points: Fix[];
  match: Match;
  arrival: string | null;
  departure: string | null;
  normal_seconds: number | null;
  off_seconds: number | null;
  continuation: boolean;
  pause_id?: string;
  details?: {
    title?: string;
    category?: string;
    note?: string;
    cost_total?: number;
    currency?: string;
  };
};
type Drive = Base & {
  type: "trip";
  trip_id: string;
  end_time?: string;
  distance_km: number | null;
  average_speed_kmh: number | null;
  parked_start?: string;
  pause_seconds?: number;
  start_location?: string;
  end_location?: string;
  review?: boolean;
};
type Host = {
  t: (en: string, de: string) => string;
  stamp: (date: string) => string;

  measure: (value: number | null, speed?: boolean) => string | null;
  duration: (value: number) => string;
  money: (value?: number, currency?: string) => string | null;
  name: (drive: Drive, side: "start" | "end") => string;
  navigate: (section: string, target: Target) => void;
  route: (drive: Drive, title: string) => void;
  edit: (visit: Visit, container: HTMLElement) => void;
  day: (day: string) => void;
};
type Props = {
  rows: (Visit | Drive)[];
  days: string[];
  ignored: { day: string; start_time: string; end_time: string }[];
  host: Host;
};

const symbol = (name: string) =>
  createElement("ha-icon", { icon: "mdi:" + name, "aria-hidden": true });
function AddStop({ visit, host }: { visit: Visit; host: Host }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = host;
  const points: Stop[] = visit.points
    .map((p) => ({
      coords: p.coords,
      street: p.street,
      address: p.location,
      name: p.match?.name || p.business,
      via: p.match?.via,
    }))
    .filter((p) => p.coords || p.street || p.name);
  if (!points.length) return null;
  const reserved = points.some((p) => p.via === "home" || p.via === "place");
  function choose(section: string) {
    dialog.current?.close();
    host.navigate(section, { points, id: visit.match.id });
  }
  return (
    <>
      <button
        type="button"
        className="add-stop"
        title={t("Link this stop", "Stopp zuordnen")}
        aria-label={t("Link stop", "Stopp zuordnen") + " · " + visit.name}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M5 12h14M12 5v14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <dialog
        className="choose-stop"
        ref={dialog}
        aria-label={t("Link this stop", "Stopp zuordnen")}
      >
        <h2>{t("Link this stop", "Stopp zuordnen")}</h2>
        <p>{visit.name}</p>
        {visit.address !== visit.name && <small>{visit.address}</small>}
        <div className="choose-types">
          {!reserved && (
            <button onClick={() => choose("customers")}>
              {symbol("account-outline")}
              {t("Customer", "Kunde")}
            </button>
          )}
          <button onClick={() => choose("places")}>
            {symbol("map-marker-outline")}
            {t("Known place", "Bekannter Ort")}
          </button>
        </div>
        <button className="ghost" onClick={() => dialog.current?.close()}>
          {t("Cancel", "Abbrechen")}
        </button>
      </dialog>
    </>
  );
}

function VisitCard({ visit: v, host }: { visit: Visit; host: Host }) {
  const editor = useRef<HTMLDivElement>(null);
  const { t } = host;
  const { match: m, details: d } = v;
  const home = m.category === "home" || m.via === "home";
  const place = m.kind === "place" || m.via === "place";
  const type = home
    ? t("Home", "Zuhause")
    : place
      ? t("Known place", "Bekannter Ort")
      : m.id
        ? t("Customer", "Kunde")
        : t("Stop", "Stopp");
  const color =
    m.color || (home ? "#28a88b" : place ? "#6989dd" : "var(--tl-accent)");
  const text = [
    d?.title,
    d?.category,
    host.money(d?.cost_total, d?.currency),
    d?.note,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <li className="item stop" style={{ "--site": color } as CSSProperties}>
      <span className="dot">
        {symbol(
          home
            ? "home-outline"
            : m.kind === "customer"
              ? "domain"
              : "map-marker-outline",
        )}
      </span>
      <article className="visit-card">
        <div className="visit-head">
          <div>
            <div className="kind">
              {type}
              {v.timeline && " · Google Timeline"}
              {v.continuation && t(" · Continued", " · Fortsetzung")}
            </div>
            <h3>
              {m.id ? (
                <button
                  className="visit-link"
                  onClick={() =>
                    host.navigate(place ? "places" : "customers", { id: m.id })
                  }
                >
                  {v.name}
                </button>
              ) : (
                v.name
              )}
            </h3>
          </div>
          {v.pause_id && (
            <button
              className="icon ghost"
              aria-label={t("Edit stop", "Halt bearbeiten")}
              onClick={() => editor.current && host.edit(v, editor.current)}
            >
              {symbol("pencil-outline")}
            </button>
          )}
          <AddStop visit={v} host={host} />
        </div>
        {v.address && v.address !== v.name && (
          <div className="address">{v.address}</div>
        )}
        <div className="visit-times">
          <div>
            <small>{t("Arrived", "Ankunft")}</small>
            {v.arrival ? host.stamp(v.arrival) : t("Unknown", "Unbekannt")}
          </div>
          <div>
            <small>
              {v.estimated_departure
                ? t("Estimated departure", "Geschätzte Abfahrt")
                : t("Departed", "Abfahrt")}
            </small>
            {v.departure
              ? host.stamp(v.departure)
              : t("Not recorded", "Nicht erfasst")}
          </div>
        </div>
        {v.duration_seconds !== null ? (
          <div className="visit-hours">
            <div>
              <small>{t("Total visit", "Gesamt")}</small>
              <b>{host.duration(v.duration_seconds)}</b>
            </div>
            {!home && (
              <>
                <div>
                  <small>{t("Normal", "Regulär")}</small>
                  <b>{host.duration(v.normal_seconds!)}</b>
                </div>
                <div>
                  <small>{t("Off hours", "Außerhalb")}</small>
                  <b>{host.duration(v.off_seconds!)}</b>
                </div>
              </>
            )}
            <div className="decimal">
              <small>{t("Decimal hours", "Stunden")}</small>
              <b>{(v.duration_seconds / 3600).toFixed(2)}</b>
            </div>
          </div>
        ) : (
          <p className="address">
            {t(
              "Incomplete visit · Hours excluded",
              "Unvollständig · Keine Stunden",
            )}
          </p>
        )}
        {text && <p>{text}</p>}
        <div ref={editor} />
      </article>
    </li>
  );
}

function DriveRow({ drive: d, host }: { drive: Drive; host: Host }) {
  const { t } = host;
  const from = host.name(d, "start"),
    to = host.name(d, "end");
  const title = from + " → " + to;
  return (
    <li className="item trip" data-trip-id={d.trip_id}>
      <span className="dot">{symbol("car-outline")}</span>
      <div className="drive-card">
        <button
          className="drive-route"
          aria-label={t("Show route", "Route anzeigen") + " · " + title}
          onClick={() => host.route(d, title)}
        >
          <span className="title">{title}</span>
          <span>{host.measure(d.distance_km)}</span>
        </button>
        <details>
          <summary>
            {d.duration_seconds != null && (
              <strong>{host.duration(d.duration_seconds)} · </strong>
            )}
            {d.review
              ? t("Review nearby drive", "Kurze Fahrt prüfen")
              : t("Details", "Details")}
          </summary>
          <dl>
            {d.timeline && (
              <>
                <dt>{t("Source", "Quelle")}</dt>
                <dd>
                  Google Timeline ·{" "}
                  {t("Estimated leg distance", "Geschätzte Teilstrecke")}
                </dd>
              </>
            )}
            <dt>{t("From", "Start")}</dt>
            <dd>{d.start_location || from}</dd>
            <dt>{t("To", "Ziel")}</dt>
            <dd>{d.end_location || to}</dd>
            <dt>
              {d.parked_start
                ? t("Estimated departure", "Geschätzte Abfahrt")
                : t("Departed", "Abfahrt")}
            </dt>
            <dd>{host.stamp(d.start_time)}</dd>
            {d.parked_start && (
              <>
                <dt>{t("Ignition on", "Zündung an")}</dt>
                <dd>
                  {host.stamp(d.parked_start)} ·{" "}
                  {t("Parked time excluded", "Standzeit abgezogen")}
                </dd>
              </>
            )}
            {!!d.pause_seconds && (
              <>
                <dt>{t("Pauses excluded", "Pausen abgezogen")}</dt>
                <dd>{host.duration(d.pause_seconds)}</dd>
              </>
            )}
            <dt>{t("Arrived", "Ankunft")}</dt>
            <dd>{d.end_time ? host.stamp(d.end_time) : "—"}</dd>
            {d.duration_seconds != null && (
              <>
                <dt>{t("Drive time", "Fahrzeit")}</dt>
                <dd>
                  {host.duration(d.duration_seconds)} ·{" "}
                  {(d.duration_seconds / 3600).toFixed(2)} {t("hr", "Std.")}
                </dd>
              </>
            )}
            {d.average_speed_kmh != null && (
              <>
                <dt>{t("Speed", "Tempo")}</dt>
                <dd>{host.measure(d.average_speed_kmh, true)}</dd>
              </>
            )}
          </dl>
        </details>
      </div>
    </li>
  );
}

function Timeline({ rows, days, ignored, host }: Props) {
  const { t } = host;

  const fmt = new Intl.DateTimeFormat(t("en-US", "de"), {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  return (
    <>
      <style>{styles}</style>
      {!rows.length && (
        <div className="empty">
          {t("No arrivals or departures.", "Keine Ankünfte oder Abfahrten.")}
        </div>
      )}
      {days.map((day) => {
        const entries = rows.filter((r) => r.day === day);
        if (!entries.length) return null;
        const stationary = ignored.filter((r) => r.day === day);
        const trips = entries.filter((r) => r.type === "trip");
        const count = entries.length - trips.length;
        return (
          <section key={day} className="visit-day">
            {days.length > 1 && (
              <h2 className="day-heading">
                <button onClick={() => host.day(day)}>
                  {fmt.format(new Date(day + "T12:00"))}
                  <small>
                    {count}{" "}
                    {count === 1 ? t("stop", "Stopp") : t("stops", "Stopps")} ·{" "}
                    {trips.length
                      ? host.measure(
                          trips.reduce((n, r) => n + (r.distance_km || 0), 0),
                        )
                      : t("No drives", "Keine Fahrten")}
                  </small>
                </button>
              </h2>
            )}
            <ol className="visit-list">
              {entries.map((r) =>
                r.type === "stop" ? (
                  <VisitCard key={r.visit_id} visit={r} host={host} />
                ) : (
                  <DriveRow key={r.trip_id} drive={r} host={host} />
                ),
              )}
            </ol>
            {!!stationary.length && (
              <details className="parked">
                <summary>
                  {stationary.length}{" "}
                  {t("stationary records excluded", "Standzeiten ausgeblendet")}
                </summary>
                {stationary.map((r) => (
                  <div key={r.start_time}>
                    {host.stamp(r.start_time)} – {host.stamp(r.end_time)}
                  </div>
                ))}
              </details>
            )}
          </section>
        );
      })}
    </>
  );
}
export function mountTimeline(container: HTMLElement, props: Props) {
  const root = createRoot(container);
  root.render(<Timeline {...props} />);
  return () => root.unmount();
}
