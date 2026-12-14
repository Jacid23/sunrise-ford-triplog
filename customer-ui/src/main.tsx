import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  blank,
  leave,
  matches,
  type Customer,
  type Snapshot,
  type Host,
} from "./model";
import { History, Locations } from "./Activity";
import { RecordForm } from "./Record";
import style from "./style.css?inline";

type Guard = { dirty: boolean; busy: boolean };
function Workspace({ host, guard }: { host: Host; guard: Guard }) {
  const [data, setData] = useState<Snapshot>();
  const [q, search] = useState("");
  const [withoutPins, onlyMissing] = useState(false);
  const [draft, edit] = useState<Customer>();
  const [busy, setBusy] = useState(false);
  const [error, fail] = useState(""),
    [message, notify] = useState("");
  const [target, link] = useState(
    host.target?.coords ? host.target : undefined,
  );
  const [choice, select] = useState("");
  const [pending, ask] = useState<Customer[]>();
  const form = useRef<HTMLDivElement>(null);
  const customers = data?.customers ?? [];
  const saved = customers.find((c) => c.id === draft?.id);
  const dirty =
    !!draft && JSON.stringify(draft) !== JSON.stringify(saved || blank());
  guard.dirty = dirty;
  const counts = useMemo(() => {
    const totals = new Map<string, number>();
    for (const v of data?.visits || [])
      if (v.customer) totals.set(v.customer, (totals.get(v.customer) || 0) + 1);
    return totals;
  }, [data]);
  function open(c?: Customer) {
    if (busy || !leave(dirty)) return;
    edit(c);
    fail("");
    notify("");
    ask(undefined);
    if (c)
      requestAnimationFrame(() =>
        form.current?.scrollIntoView({ block: "nearest" }),
      );
  }
  async function run(action = "list", payload?: unknown) {
    if (guard.busy) return;
    setBusy(true);
    guard.busy = true;
    fail("");
    notify("");
    try {
      const next = await host.command({
        action,
        ...(data ? { revision: data.revision, payload } : {}),
      });
      setData(next);
      if (action === "list")
        edit(
          next.customers.find((c) => c.id === host.target?.id) ??
            (target ? undefined : next.customers[0]),
        );
      else {
        const record =
          action === "save"
            ? next.customers.find(
                (c) => c.id === (draft?.id || next.customers.at(-1)?.id),
              )
            : next.customers[0];
        edit(record);
        ask(undefined);
        search("");
        onlyMissing(false);
        link(undefined);
        notify(
          action === "save"
            ? "Saved. Timeline names updated."
            : action === "delete"
              ? "Customer deleted. Trips preserved."
              : next.customers.length -
                customers.length +
                " customers added. Existing records kept.",
        );
      }
    } catch (e) {
      fail((e as Error).message || "Unable to load the customer directory.");
    } finally {
      guard.busy = false;
      setBusy(false);
    }
  }
  useEffect(() => {
    void run();
    const warn = (e: BeforeUnloadEvent) => {
      if (guard.dirty || guard.busy) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  async function read(file?: File) {
    if (!file) return;
    try {
      if (file.size > 4_000_000) throw Error();
      const list = JSON.parse(await file.text()).customers;
      if (
        !Array.isArray(list) ||
        !list.length ||
        !list.every((c) => typeof c?.name === "string")
      )
        throw Error();
      ask(list);
      fail("");
    } catch {
      fail("Choose a customer-only JSON export up to 4 MB.");
    }
  }
  function exportData() {
    const a = document.createElement("a");
    a.download = "Sunrise-customers.json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ customers }, null, 2)], {
        type: "application/json",
      }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  function prepare() {
    if (!target?.coords || !leave(dirty)) return;
    const [latitude, longitude] = target.coords;
    const c = customers.find((x) => x.id === choice) ?? blank();
    const pin = { latitude, longitude, radiusMeters: 100 };
    const alias = target.name || "";
    const aliases =
      alias && !c.timelineAliases.includes(alias)
        ? [...c.timelineAliases, alias]
        : c.timelineAliases;
    edit({
      ...c,
      name: c.name || alias,
      timelineAliases: aliases,
      timelineLocations: [...c.timelineLocations, pin],
    });
    link(undefined);
    ask(undefined);
    requestAnimationFrame(() =>
      form.current?.scrollIntoView({ block: "nearest" }),
    );
  }
  if (!data)
    return error ? (
      <p role="alert">
        {error} <button onClick={() => run()}>Retry</button>
      </p>
    ) : (
      <p role="status">Reading trip history…</p>
    );
  if (host.section === "locations")
    return <Locations data={data} host={host} />;
  const list = customers
    .filter((c) => !withoutPins || c.timelineLocations.length === 0)
    .filter((c) => matches(q, c.name, c.contact, c.notes, ...c.timelineAliases))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      {error && (
        <p className="feedback" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="feedback" role="status">
          {message}
        </p>
      )}
      {target && (
        <section className="box">
          <h3>Link this stop</h3>
          <p>
            {target.address} · {target.coords?.join(", ")}
          </p>
          <div className="controls">
            <select
              value={choice}
              aria-label="Link to customer"
              onChange={(e) => select(e.target.value)}
            >
              <option value="">New customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button className="primary" onClick={prepare}>
              Review matching rules
            </button>
            <button onClick={() => link(undefined)}>Cancel</button>
          </div>
        </section>
      )}
      <div className="workspace">
        <section className="box directory">
          <div className="row">
            <h2>Customers</h2>
            <button
              disabled={busy}
              className="primary"
              onClick={() => open(blank())}
            >
              + New
            </button>
          </div>
          <p>
            {customers.length} records ·{" "}
            {customers.filter((c) => !c.timelineLocations.length).length}{" "}
            without GPS pins
          </p>
          <label className="inline">
            <input
              type="checkbox"
              checked={withoutPins}
              onChange={(e) => onlyMissing(e.target.checked)}
            />
            Only customers without GPS pins
          </label>
          <input
            aria-label="Search customers"
            type="search"
            placeholder="Name, alias or contact"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          <div className="list">
            {list.map((c) => (
              <button
                disabled={busy}
                className="person"
                key={c.id}
                aria-pressed={draft?.id === c.id}
                onClick={() => open(c)}
              >
                <i style={{ backgroundColor: c.color }} />
                <span>
                  <strong>{c.name}</strong>
                  <small>
                    {c.timelineLocations.length
                      ? c.timelineLocations.length +
                        " GPS · " +
                        c.timelineAliases.length +
                        (c.timelineAliases.length === 1 ? " alias" : " aliases")
                      : "No GPS pin"}
                  </small>
                </span>
                <b title="Linked entries">{counts.get(c.id) || 0}</b>
              </button>
            ))}
            {!list.length && (
              <p>
                {customers.length
                  ? "No customers match."
                  : "Import your directory or create your first customer."}
              </p>
            )}
          </div>
          <div className="controls">
            <label>
              Import customers
              <input
                disabled={dirty || busy}
                type="file"
                accept=".json,application/json"
                onChange={(e) => {
                  void read(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {pending && (
              <>
                <p>
                  Import {pending.length} records? Existing names and IDs will
                  be skipped.
                </p>
                <button
                  disabled={dirty || busy}
                  onClick={() => run("import", pending)}
                >
                  Confirm import
                </button>
                <button onClick={() => ask(undefined)}>Cancel</button>
              </>
            )}
            {!!customers.length && (
              <button disabled={busy} onClick={exportData}>
                Export saved customers
              </button>
            )}
          </div>
        </section>
        <div className="editor" ref={form}>
          {draft ? (
            <RecordForm
              key={draft.id}
              record={draft}
              change={edit}
              busy={busy}
              dirty={dirty}
              cancel={() => edit(saved ?? blank())}
              save={() => run("save", draft)}
              remove={() => run("delete", draft.id)}
            />
          ) : (
            <p>
              Select a customer or add one to connect stops across your
              timeline.
            </p>
          )}
        </div>
        {saved && (
          <History
            key={saved.id}
            host={host}
            visits={data.visits.filter((v) => v.customer === saved.id)}
          />
        )}
      </div>
    </>
  );
}

export function mount(container: HTMLElement, host: Host) {
  const root = createRoot(container);
  const guard = { dirty: false, busy: false };
  root.render(
    <div className="sunrise">
      <style>{style}</style>
      <Workspace host={host} guard={guard} />
    </div>,
  );
  return {
    destroy: () => root.unmount(),
    canLeave: () => !guard.busy && leave(guard.dirty),
  };
}
