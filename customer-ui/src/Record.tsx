import { useState } from "react";
import {
  categories,
  placeCategories,
  maps,
  type Customer,
  type Pin,
  type Profile,
} from "./model";

function Business({ p }: { p: Profile }) {
  const safe = (url: string) => /^https?:\/\//i.test(url);
  return (
    <article>
      <strong>{p.name}</strong>
      <small>{p.category}</small>
      <a
        href={safe(p.mapsUrl) ? p.mapsUrl : maps(p.address || p.name)}
        rel="noreferrer"
        target="_blank"
      >
        {p.address || "View in Maps"} ↗
      </a>
      {p.phone && (
        <a href={"tel:" + p.phone.replace(/[^0-9+]/g, "")}>{p.phone}</a>
      )}
      {safe(p.website) && (
        <a href={p.website} rel="noreferrer" target="_blank">
          Website ↗
        </a>
      )}
      {p.currentHours && <small>Saved hours · {p.currentHours}</small>}
    </article>
  );
}

function Pins({ pins, set }: { pins: Pin[]; set: (p: Pin[]) => void }) {
  return (
    <section className="rules">
      <div className="row">
        <h3>GPS pins</h3>
        <button
          type="button"
          onClick={() =>
            set([...pins, { latitude: NaN, longitude: NaN, radiusMeters: 150 }])
          }
        >
          + Add pin
        </button>
      </div>
      <p>
        Use one pin per building or lot. Smaller circles help separate
        neighboring sites.
      </p>
      {pins.map((p, i) => (
        <div className="pin" key={i}>
          {(["latitude", "longitude", "radiusMeters"] as const).map((k, j) => (
            <label key={k}>
              {["Latitude", "Longitude", "Radius (m)"][j]}
              <input
                required
                type="number"
                step="any"
                min={[-90, -180, 1][j]}
                max={[90, 180, 5000][j]}
                value={Number.isFinite(p[k]) ? p[k] : ""}
                onChange={(e) =>
                  set(
                    pins.map((v, n) =>
                      n === i ? { ...v, [k]: e.target.valueAsNumber } : v,
                    ),
                  )
                }
              />
            </label>
          ))}
          <div className="row">
            {Number.isFinite(p.latitude) && Number.isFinite(p.longitude) && (
              <a
                target="_blank"
                rel="noreferrer"
                href={maps(p.latitude + "," + p.longitude)}
              >
                Map ↗
              </a>
            )}
            <button
              type="button"
              aria-label={"Remove pin " + (i + 1)}
              onClick={() => set(pins.filter((_, n) => n !== i))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

type Props = {
  record: Customer;
  change: (c: Customer) => void;
  save: () => void;
  remove: () => void;
  linking: boolean;
  busy: boolean;
  dirty: boolean;
  cancel: () => void;
};
export function RecordForm({
  record: c,
  change,
  save,
  remove,
  linking,
  busy,
  dirty,
  cancel,
}: Props) {
  const set = (fields: Partial<Customer>) => change({ ...c, ...fields });
  const place = c.kind === "place";
  const noun = place ? "place" : "customer";
  const [confirm, setConfirm] = useState(false);
  return (
    <form
      className="box record"
      onSubmit={(e) => {
        e.preventDefault();
        if (!busy && !confirm) save();
      }}
    >
      <fieldset disabled={busy}>
        <div className="row">
          {linking && (
            <button type="button" onClick={cancel}>
              Back to list
            </button>
          )}
          <span className="eyebrow">
            {place
              ? c.id
                ? "Known place"
                : "New known place"
              : c.id
                ? "Customer record"
                : "New customer"}
          </span>
          {dirty && <small>Unsaved changes</small>}
        </div>
        <h2>{c.name || "Add " + noun}</h2>
        <div className="identity">
          <label>
            Color
            <input
              type="color"
              value={c.color}
              onChange={(e) => set({ color: e.target.value })}
            />
          </label>
          <label>
            {place ? "Place name" : "Customer name"}
            <input
              required
              maxLength={200}
              value={c.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </label>
        </div>
        <label>
          Contact
          <input
            value={c.contact}
            placeholder="Phone or email"
            maxLength={500}
            onChange={(e) => set({ contact: e.target.value })}
          />
        </label>
        <div className="pair">
          <label>
            Category
            <select
              value={c.timelineCategory}
              onChange={(e) =>
                set({
                  timelineCategory: e.target.value,
                  ...(e.target.value === "home"
                    ? { timelineContext: "personal", name: c.name || "Home" }
                    : {}),
                })
              }
            >
              {Object.entries(place ? placeCategories : categories).map(
                ([value, title]) => (
                  <option value={value} key={value}>
                    {title}
                  </option>
                ),
              )}
            </select>
          </label>
          <label>
            Lane
            <select
              disabled={c.timelineCategory === "home"}
              value={c.timelineContext}
              onChange={(e) => set({ timelineContext: e.target.value })}
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </label>
        </div>
        {c.timelineCategory === "home" && (
          <small>
            Includes Home Assistant’s home zone and trips labeled Home. Add any
            other addresses and pins below.
          </small>
        )}
        <Pins
          pins={c.timelineLocations}
          set={(timelineLocations) => set({ timelineLocations })}
        />
        <label>
          Names and street addresses
          <textarea
            rows={3}
            placeholder="One name or street address per line"
            value={c.timelineAliases.join("\n")}
            onChange={(e) =>
              set({ timelineAliases: e.target.value.split("\n") })
            }
          />
        </label>
        <small>
          Include the city for addresses shared across towns. Keep one name or
          address per line. Nearby businesses keep their names unless a saved
          rule matches them.
        </small>
        <label>
          Notes
          <textarea
            rows={3}
            maxLength={10000}
            value={c.notes}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </label>
        {c.businessProfiles.length > 0 && (
          <details>
            <summary>
              Saved business details ({c.businessProfiles.length})
            </summary>
            {c.businessProfiles.map((p, i) => (
              <Business key={i} p={p} />
            ))}
          </details>
        )}
        {confirm ? (
          <section className="confirm" role="alert">
            <strong>Delete {c.name}?</strong>
            <p>
              This removes the {noun} and matching rules. Archived trips and
              addresses will be kept.
            </p>
            <div className="controls">
              <button type="button" onClick={() => setConfirm(false)}>
                Keep {noun}
              </button>
              <button type="button" className="danger" onClick={remove}>
                Confirm deletion
              </button>
            </div>
          </section>
        ) : (
          <div className="controls">
            <button
              className="primary"
              disabled={!dirty || !c.name.trim()}
              type="submit"
            >
              {c.id ? "Save changes" : "Add " + noun}
            </button>
            {dirty && (
              <button type="button" onClick={cancel}>
                Discard
              </button>
            )}
            {c.id && !linking && (
              <button
                type="button"
                className="danger"
                onClick={() => setConfirm(true)}
              >
                Delete {noun}
              </button>
            )}
          </div>
        )}
      </fieldset>
    </form>
  );
}
