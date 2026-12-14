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
import { LinkStops } from "./LinkStops";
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
  const [target, link] = useState(host.target?.points);
  const place = host.section === "places";
  const noun = place ? "place" : "customer";
  const plural = place ? "places" : "customers";
  const records = (state?: Snapshot) =>
    (state?.customers ?? []).filter((c) => (c.kind === "place") === place);
  const [pending, ask] = useState<Customer[]>();
  const form = useRef<HTMLDivElement>(null);
  const previousChoice = useRef<HTMLElement | null>(null);
  const customers = records(data);
  const saved = customers.find((c) => c.id === draft?.id);
  const dirty =
    !!draft && JSON.stringify(draft) !== JSON.stringify(saved || blank(place));
  guard.dirty = dirty;
  const counts = useMemo(() => {
    const totals = new Map<string, number>();
    for (const v of data?.visits || [])
      if (v.customer && v.side === "end")
        totals.set(v.customer, (totals.get(v.customer) || 0) + 1);
    return totals;
  }, [data]);
  function open(c?: Customer) {
    if (busy || !leave(dirty)) return;
    if (target)
      previousChoice.current = form.current?.querySelector(":focus") ?? null;
    edit(c);
    fail("");
    notify("");
    ask(undefined);
    if (c)
      requestAnimationFrame(() => {
        if (target)
          form.current
            ?.querySelector<HTMLElement>(".link-review")
            ?.focus({ preventScroll: true });
        form.current?.scrollIntoView({ block: target ? "start" : "nearest" });
      });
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
          target
            ? undefined
            : (records(next).find((c) => c.id === host.target?.id) ??
                records(next)[0]),
        );
      else {
        const record =
          action === "save"
            ? records(next).find(
                (c) => c.id === (draft?.id || records(next).at(-1)?.id),
              )
            : records(next)[0];
        const keepLink = action === "import" && !!target;
        edit(keepLink ? undefined : record);
        ask(undefined);
        search("");
        onlyMissing(false);
        if (!keepLink) link(undefined);
        const added = records(next).length - customers.length;
        notify(
          action === "save"
            ? "Saved. Timeline names updated."
            : action === "delete"
              ? (place ? "Place" : "Customer") + " deleted. Trips preserved."
              : added +
                " " +
                (added === 1 ? noun : plural) +
                " added. Existing records kept.",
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
      const list = JSON.parse(await file.text())[plural];
      if (
        !Array.isArray(list) ||
        !list.length ||
        !list.every(
          (c) => typeof c?.name === "string" && (c.kind === "place") === place,
        )
      )
        throw Error();
      ask(list);
      fail("");
    } catch {
      fail("Choose a " + noun + " JSON export up to 4 MB.");
    }
  }
  function exportData() {
    const a = document.createElement("a");
    a.download = "Sunrise-" + plural + ".json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ [plural]: customers }, null, 2)], {
        type: "application/json",
      }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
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
  const importer = (
    <div className="controls">
      <label>
        Import {plural}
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
            Import {pending.length} records? Existing names and IDs will be
            skipped.
          </p>
          <button
            disabled={dirty || busy}
            onClick={() => run("import", pending)}
          >
            Confirm import
          </button>
          <button disabled={busy} onClick={() => ask(undefined)}>
            Cancel import
          </button>
        </>
      )}
    </div>
  );
  const editor = draft && (
    <RecordForm
      key={draft.id}
      record={draft}
      change={edit}
      busy={busy}
      dirty={dirty}
      linking={!!target}
      cancel={() => {
        edit(target ? undefined : (saved ?? blank(place)));
        if (target) {
          fail("");
          requestAnimationFrame(() => previousChoice.current?.focus());
        }
      }}
      save={() => run("save", draft)}
      remove={() => run("delete", draft.id)}
    />
  );
  const feedback = (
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
    </>
  );
  if (target)
    return (
      <>
        {feedback}
        <div ref={form}>
          <div hidden={!!editor}>
            <LinkStops
              suggestedId={host.target?.id}
              points={target}
              place={place}
              records={customers}
              busy={busy}
              importer={importer}
              review={open}
              cancel={() => {
                ask(undefined);
                link(undefined);
                fail("");
                notify("");
              }}
            />
          </div>
          {editor && (
            <div className="link-review" tabIndex={-1}>
              {editor}
            </div>
          )}
        </div>
      </>
    );
  return (
    <>
      {feedback}
      <div className="workspace">
        <section className="box directory">
          <div className="row">
            <h2>{place ? "Known places" : "Customers"}</h2>
            <button
              disabled={busy}
              className="primary"
              onClick={() => open(blank(place))}
            >
              + New
            </button>
          </div>
          <p>
            {customers.length} {customers.length === 1 ? "record" : "records"} ·{" "}
            {customers.filter((c) => !c.timelineLocations.length).length}{" "}
            without GPS pins
          </p>
          <label className="inline">
            <input
              type="checkbox"
              checked={withoutPins}
              onChange={(e) => onlyMissing(e.target.checked)}
            />
            Only {plural} without GPS pins
          </label>
          <input
            aria-label={"Search " + plural}
            type="search"
            placeholder="Name, address or alias"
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
                <b title="Arrivals">{counts.get(c.id) || 0}</b>
              </button>
            ))}
            {!list.length && (
              <p>
                {customers.length
                  ? "No " + plural + " match."
                  : place
                    ? "Add your home, a hotel or a regular stop."
                    : "Import your directory or create your first customer."}
              </p>
            )}
          </div>
          <div className="controls">
            {importer}
            {!!customers.length && (
              <button disabled={busy} onClick={exportData}>
                Export saved {plural}
              </button>
            )}
          </div>
        </section>
        <div className="editor" ref={form}>
          {editor || (
            <p>
              Select a {noun} or add one to connect stops across your timeline.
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

export { mountTimeline } from "./Timeline";
