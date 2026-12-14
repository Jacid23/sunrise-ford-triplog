import { stopsFor, overview, pinButton, addMarkers, nativeStopMap, drivePaths, loadPaths, canEstimate, publicEstimate } from "./trip-map.js?v=routes1";

const MAPLIBRE_ASSETS = "https://cdn.jsdelivr.net/npm/maplibre-gl@5.12.0/dist";
const BASEMAP_STYLES = {
  dark: "https://tiles.openfreemap.org/styles/dark",
  light: "https://tiles.openfreemap.org/styles/liberty",
};
const SWISS_IMAGERY = "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg";
const MAP_MODE_KEY = "sunrise-ford-triplog-map-mode";
const UNIT_KEY = "sunrise-ford-triplog-distance-unit";
const KM_PER_MILE = 1.609344;

let mapLibrary;
function loadMapLibrary() {
  if (!mapLibrary) {
    mapLibrary = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${MAPLIBRE_ASSETS}/maplibre-gl.js`;
      script.integrity = "sha384-7+0QVD3+GoeOjaW35yTmpj0FR1K45ugw4ZUY0qEFomHSmAude6e9nB6/Xy5aPnzQ";
      script.crossOrigin = "anonymous";
      script.onload = () => {
        if (window.maplibregl?.Map) resolve(window.maplibregl);
        else reject(new Error("MapLibre is unavailable"));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("MapLibre could not be loaded"));
      };
      document.head.append(script);
    }).catch((error) => {
      mapLibrary = null;
      throw error;
    });
  }
  return mapLibrary;
}

const elementName = "sunrise-ford-triplog-logbook";
// Keep individual segments distinguishable on recorded journey maps.
const TRIP_COLORS = ["#ff304f", "#2f7ff5", "#f59f00", "#12b886", "#ae3ec9", "#00a2c7", "#e8590c", "#5c7cfa"];
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function icon(name) {
  const node = element("ha-icon");
  node.setAttribute("icon", name);
  return node;
}

function field(form, name, label, type, value = "") {
  const wrapper = element("label", label);
  const input = element("input");
  input.name = name;
  input.type = type;
  input.value = value ?? "";
  if (type === "number") {
    input.min = "0";
    input.step = "any";
  }
  wrapper.append(input);
  form.append(wrapper);
  return input;
}

// "Wiesentalstrasse 4, 8730 Uznach" -> "Uznach"; "Home" -> "Home".
function placeName(text) {
  if (!text) return null;
  const parts = String(text).split(",").map((part) => part.trim()).filter(Boolean);
  if (!parts.length) return null;
  if (parts.length > 1 && /^[A-Z]{2}(?: \d{5}(?:-\d{4})?)?$/.test(parts.at(-1))) return parts.at(-2);
  const last = parts[parts.length - 1].replace(/^(?:[A-Z]{1,2}-)?\d{4,5}\s+/, "");
  return last || parts[0];
}

function endpointName(row, side) {
  return row[side + "_match"]?.name || row[side + "_business"] ||
    placeName(row[side + "_location"]) || (row[side + "_coords"]?.map(n => n.toFixed(4)).join(", ") || "?");
}

const STYLE = `
  [hidden] { display: none !important; }
  .sections { display:flex; flex-wrap:wrap; gap:.25rem; border-bottom:1px solid var(--tl-line); margin-bottom:1rem; }
  .sections button { background:transparent; border:0; border-bottom:3px solid transparent; border-radius:0;
    font-weight:600; color:var(--tl-muted); padding:.65rem clamp(.35rem,2vw,1rem); }
  .sections button[aria-pressed=true] { border-bottom-color:var(--tl-accent); color:var(--primary-text-color); }
  @media (max-width: 520px) {
    .sections { display:grid; grid-template-columns:1fr 1fr; }
    .sections button { justify-content:center; }
  }
  :host { display: grid; grid-template-columns: minmax(0, 1fr); isolation: isolate;
    color: var(--primary-text-color);
    --tl-radius: var(--ha-card-border-radius, 12px);
    --tl-card: var(--card-background-color, var(--ha-card-background));
    --tl-line: var(--divider-color);
    --tl-muted: var(--secondary-text-color);
    --tl-accent: var(--primary-color);
    --tl-soft: var(--secondary-background-color); }
  /* Share the panel width, but size the wallpaper independently of the results.
     Sticky positioning keeps the image inside the panel as Home Assistant scrolls. */
  :host::before {
    content: ""; grid-area: 1 / 1; align-self: start;
    position: sticky; top: 0; height: 100vh; height: 100dvh;
    z-index: -1; pointer-events: none;
    background: var(--lovelace-background, var(--primary-background-color));
    background-size: cover; background-repeat: no-repeat; background-attachment: scroll;
  }
  main { grid-area: 1 / 1; align-self: start; box-sizing: border-box;
    width: 100%; max-width: 86rem; margin: 0 auto; padding: 0 1rem 2rem; }
  header { display: flex; align-items: center; gap: .5rem; min-height: 56px; }
  header h1 { flex: 1; }
  .vehicle-picture { height: 64px; max-width: 12rem; object-fit: contain; margin-block: .25rem; }
  .vehicle-picture[hidden] { display: none; }
  @media (max-width: 600px) { .vehicle-picture { height: 40px; max-width: 7rem; } }
  h1 { font-size: 1.5rem; font-weight: 500; margin: 0; }
  h2 { font-size: 1rem; font-weight: 500; margin: 0; }
  .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; margin: .25rem 0 1rem; }
  .day, .date-nav, .period { display: flex; align-items: center; gap: .25rem; }
  .day { flex-wrap:wrap; gap:.5rem; }
  .toolbar select { max-width:100%; }
  .date-nav { flex-wrap:wrap; }
  @media (max-width: 600px) {
    .day { width:100%; justify-content:space-between; }
    .date-nav { order:1; width:100%; }
    .date-nav input { flex:1; min-width:0; }
    .date-nav button:last-child { padding-inline:.4rem; }
  }
  .period { border:1px solid var(--tl-line); border-radius:10px; padding:2px; background:var(--tl-card); }
  .period button { border:0; min-height:34px; padding:.35rem .85rem; font-weight:600; }
  .period [aria-pressed=true] { color:var(--text-primary-color,white); background:var(--tl-accent); }
  .week-range { margin:0 0 .7rem; font-weight:600; font-size:1.15rem; }
  .day-heading { position:relative; margin:.85rem 0; }
  .day-heading:first-child { margin-top:0; }
  .day-heading button { width:100%; justify-content:space-between; gap:.5rem; flex-wrap:wrap;
    font-weight:600; border-inline-start:3px solid var(--tl-accent); }
  .day-heading small { color:var(--tl-muted); font-weight:500; font-variant-numeric:tabular-nums; }
  select, input, button { box-sizing: border-box; font: inherit; color: inherit;
    border: 1px solid var(--tl-line); border-radius: 8px; padding: .45rem .65rem;
    background: var(--tl-card); min-height: 38px; }
  select:focus-visible, input:focus-visible, button:focus-visible, summary:focus-visible {
    outline: 2px solid var(--tl-accent); outline-offset: 1px; }
  button { cursor: pointer; display: inline-flex; align-items: center; gap: .35rem; }
  button:hover { background: var(--tl-soft); }
  button:disabled { cursor: default; opacity: .6; }
  button.icon { padding: .45rem; min-width: 38px; justify-content: center; }
  button.ghost { border-color: transparent; background: transparent; color: var(--tl-accent); padding-inline: .4rem; }
  button.ghost:hover { background: var(--tl-soft); }
  button.primary { color: var(--text-primary-color, #fff); background: var(--tl-accent); border-color: var(--tl-accent); }
  button ha-icon { --mdc-icon-size: 18px; }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr)); gap: .6rem; margin-bottom: 1rem; }
  .kpi { background: var(--tl-card); border: 1px solid var(--tl-line); border-radius: var(--tl-radius); padding: .7rem .9rem; }
  .kpi span { display: block; font-size: .8rem; color: var(--tl-muted); }
  .kpi b { display: block; font-size: 1.35rem; font-weight: 500; margin-top: .15rem; overflow-wrap: anywhere; }
  @media (max-width: 600px) {
    .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .kpi b { font-size: 1.1rem; }
  }
  .layout { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); gap: 1rem; align-items: start; }
  .map-column { position: sticky; top: 1rem; }
  @media (max-width: 900px) {
    .layout { grid-template-columns: minmax(0, 1fr); }
    .map-column { position: static; }
  }
  .actions { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .2rem; }
  details { margin-top: .4rem; }
  summary { cursor: pointer; color: var(--tl-accent); font-size: .9rem; width: fit-content; }
  dl { display: grid; grid-template-columns: auto 1fr; gap: .3rem .9rem; margin: .5rem 0 0; font-size: .9rem; }
  dt { color: var(--tl-muted); }
  dd { margin: 0; overflow-wrap: anywhere; }
  .export-dialog { color:inherit; background:var(--tl-card); border:1px solid var(--tl-line); border-radius:var(--tl-radius); max-width:min(80vw,26rem); padding:1.3rem; }
  .export-dialog p {line-height:1.5; margin:.8rem 0;}
  .export-dialog::backdrop {background:#080d1699}
  .map-card { background: var(--tl-card); border: 1px solid var(--tl-line); border-radius: var(--tl-radius); padding: .75rem; }
  .map-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .5rem; margin-bottom: .6rem; }
  .map-header label { display: flex; align-items: center; gap: .4rem; font-size: .9rem; color: var(--tl-muted); }
  .map-buttons { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .6rem; max-height:8rem; overflow:auto; }
  .route-map { height: clamp(18rem, 60vh, 38rem); border-radius: 10px; overflow: hidden; background: var(--tl-soft); }
  ha-map.route-map { display:block; width:100%; position:relative; z-index:0; }
  .stop-list > div[aria-current] { background:var(--tl-soft); border-radius:8px; }
  .map-header select { max-width:10rem; }
  .route-key { display:flex; flex-wrap:wrap; gap:.4rem .65rem; align-items:center; margin-bottom:.5rem; font-size:.82rem; }
  .route-key strong { display:inline-flex; align-items:center; gap:.45rem; }
  .route-key strong::before { content:""; width:1.75rem; border-top:3px dashed #149b99; }
  .route-key a, .route-key button { color:var(--tl-accent); }
  .route-key button { margin-inline-start:auto; font-weight:600; }
  @media (max-width: 600px) { .map-header h2 { width:100%; } .map-header select { max-width:8rem; } }
  .stop-overview { width:100%; display:block; border-radius:10px; background-color:var(--tl-soft);
    background-image:linear-gradient(to right,var(--tl-line) 1px,transparent 1px),
      linear-gradient(var(--tl-line) 1px,transparent 1px); background-size:10% 16.6667%; }
  .stop-list { display:grid; gap:.35rem; margin-top:.65rem; max-height:13rem; overflow:auto; }
  .stop-list > div { display:flex; align-items:center; gap:.6rem; overflow-wrap:anywhere; font-size:.91rem; }
  button.stop-pin, button.stop-pin:hover { justify-content:center; width:2rem; height:2rem; min-height:2rem;
    padding:0; flex:none; background:#152d41; color:white; border:3px solid; border-radius:50%; font-weight:700; }
  .maplibregl-popup-content { color:#152d41; }
  .stop-list small { color:var(--tl-muted); display:block; }
  .map-empty { height: 14rem; border-radius: 10px; background: var(--tl-soft); color: var(--tl-muted);
    display: flex; align-items: center; justify-content: center; text-align: center; padding: 1rem; }
  .empty { background: var(--tl-card); border: 1px dashed var(--tl-line); border-radius: var(--tl-radius);
    padding: 2rem 1rem; text-align: center; color: var(--tl-muted); }
  form { margin: .6rem 0 0; padding: .8rem; border-radius: 10px; background: var(--tl-soft);
    display: grid; gap: .6rem; cursor: default; }
  form h2 { font-size: .95rem; }
  label { display: grid; gap: .25rem; font-size: .9rem; }
  [role=status] { color: var(--tl-muted); }
  [role=alert] { color: var(--error-color); }
  p { margin: .4rem 0; }
  p:empty { display: none; }
`;

class FordTriplogLogbook extends HTMLElement {
  set hass(value) {
    const wasDark = this._hass?.themes?.darkMode;
    this._hass = value;
    if (this.mapMode === "auto" && wasDark !== value?.themes?.darkMode) this.updateBasemap();
    if (this.isConnected && !this.main) this.start();
    if (this.isConnected && this.archiveConnection !== value?.connection) this.watchArchive();
    this.updatePicture();
  }

  set narrow(value) {
    this._narrow = value;
    if (this.menu) this.menu.narrow = value;
  }

  connectedCallback() {
    this.watchArchive();
    if (this._hass && !this.main) this.start();
    else if (this.section && this.section !== "timeline") void this.openSection(this.section);
    else if (this.main) void this.load();
  }

  disconnectedCallback() {
    this.stopWatchingArchive();
    this.disposeTimeline?.();
    this.disposeTimeline = null;
    this.customerView?.destroy();
    this.customerView = null;
    this.customerRequest = null;
    this.routeRequest = null;
    this.clearMap();
  }

  stopWatchingArchive() {
    this.archiveListener?.abort();
    this.archiveListener = null;
    this.archiveConnection = null;
    clearInterval(this.dateTimer);
  }

  watchArchive() {
    this.stopWatchingArchive();
    const connection = this._hass?.connection;
    if (!connection?.subscribeEvents) return;
    this.archiveConnection = connection;
    const {signal} = this.archiveListener = new AbortController();
    const clock = new Intl.DateTimeFormat("sv-SE", {timeZone:this._hass.config.time_zone});
    this.localDate = () => clock.format(new Date());
    const check = () => {
      if (!this.isConnected || document.hidden || !this.day ||
          (this.section && this.section !== "timeline") ||
          this.shadowRoot.querySelector("dialog[open], form")) return;
      const midnight = this.followToday && this.day.value && this.day.value !== this.localDate();
      if (!midnight && !this.archiveChanged) return;
      this.archiveChanged = false;
      if (midnight) this.day.value = "";
      void this.load();
    };
    document.addEventListener("visibilitychange",check,{signal});
    this.dateTimer = setInterval(check,30000);
    const refresh = () => {
      if (signal.aborted) return;
      this.archiveChanged = true;
      check();
    };
    connection.subscribeEvents(refresh,"sunrise_ford_triplog_archive_updated")
      .then(unsubscribe => {
        if (signal.aborted) unsubscribe();
        else signal.addEventListener("abort",() => unsubscribe(),{once:true});
      })
      .catch(() => {
        // Older servers may not permit event subscriptions. Keep today current.
        if (!signal.aborted) {
          const fallback = setInterval(() => {if (this.followToday) refresh();},300000);
          signal.addEventListener("abort",() => clearInterval(fallback),{once:true});
        }
      });
  }

  start() {
    this.lang = this._hass.language?.startsWith("de") ? "de" : "en";
    this.mapMode = "auto";
    try {
      const saved = localStorage.getItem(MAP_MODE_KEY);
      if (["auto", "light", "dark", "swiss-imagery", "offline"].includes(saved)) this.mapMode = saved;
    } catch {
      // Storage may be disabled in embedded browsers.
    }
    const root = this.attachShadow({ mode: "open" });
    this.main = element("main");

    const header = element("header");
    this.menu = element("ha-menu-button");
    this.menu.hass = this._hass;
    this.menu.narrow = this._narrow;
    this.picture = element("img", null, "vehicle-picture");
    this.picture.alt = "";
    this.picture.hidden = true;
    this.picture.addEventListener("error", () => { this.picture.hidden = true; });
    header.append(
      this.menu, element("h1", "Triplog"), this.picture,
      this.iconButton("mdi:refresh", this.t("Refresh", "Aktualisieren"), () => this.load()),
    );

    const toolbar = element("div", null, "toolbar");
    this.vehicle = element("select");
    this.vehicle.setAttribute("aria-label", this.t("Vehicle", "Fahrzeug"));
    this.vehicle.addEventListener("change", () => this.load());
    const day = element("div", null, "day");
    this.day = element("input");
    this.day.type = "date";
    this.day.setAttribute("aria-label", this.t("Date", "Datum"));
    this.followToday = true;
    this.day.addEventListener("change", () => {
      if (this.day.value) {
        this.followToday = this.day.value === this.localDate?.();
        this.load();
      }
    });
    this.week = false;
    this.period = element("div", null, "period");
    this.period.setAttribute("role", "group");
    this.period.setAttribute("aria-label", this.t("Timeline view", "Zeitraum"));
    this.period.append(
      this.button(this.t("Day", "Tag"), () => this.setWeek(false)),
      this.button(this.t("Week", "Woche"), () => this.setWeek(true)),
    );
    this.dateNav = element("div", null, "date-nav");
    this.units = element("select");
    this.units.setAttribute("aria-label", this.t("Distance units", "Entfernungseinheit"));
    this.units.append(new Option(this.t("Miles", "Meilen"), "mi"), new Option("km", "km"));
    const country = this._hass.config.country;
    this.units.value = (country ? country.toUpperCase() === "US" : this._hass.language?.startsWith("en")) ? "mi" : "km";
    try {
      const saved = localStorage.getItem(UNIT_KEY);
      if (saved === "mi" || saved === "km") this.units.value = saved;
    } catch { /* Embedded browsers can disable storage. */ }
    this.units.addEventListener("change", () => {
      try { localStorage.setItem(UNIT_KEY, this.units.value); } catch { /* Session only. */ }
      this.load();
    });
    day.append(this.period, this.dateNav, this.units);
    this.weekRange = element("h2", null, "week-range");
    this.weekRange.hidden = true;
    this.weekRange.setAttribute("aria-live", "polite");
    this.updatePeriod();
    this.exportButton = this.button(this.t("Export", "Exportieren"), () => this.exportDialog());
    this.exportButton.prepend(icon("mdi:download-outline"));
    this.exportButton.style.marginInlineStart = "auto";
    toolbar.append(this.vehicle, day, this.exportButton);

    this.status = element("p");
    this.status.setAttribute("role", "status");
    this.error = element("p");
    this.error.setAttribute("role", "alert");
    this.kpis = element("section", null, "kpis");
    this.kpis.setAttribute("aria-label", this.t("Day summary", "Tagesübersicht"));

    const layout = element("div", null, "layout");
    const timelineColumn = element("section");
    timelineColumn.setAttribute("aria-label", this.t("Timeline", "Tagesablauf"));
    this.timeline = element("div", null, "timeline");
    timelineColumn.append(this.timeline);
    const mapColumn = element("aside", null, "map-column");
    this.mapCard = element("div", null, "map-card");
    mapColumn.append(this.mapCard);
    layout.append(timelineColumn, mapColumn);

    this.sections = element("nav", null, "sections");
    this.sections.setAttribute("aria-label", "Triplog");
    for (const [id, label] of [["timeline", "Timeline"], ["locations", this.t("Locations", "Orte")],
      ["places", this.t("Known places", "Bekannte Orte")], ["customers", this.t("Customers", "Kunden")]]) {
      const control = this.button(label, () => this.openSection(id));
      control.dataset.section = id;
      control.setAttribute("aria-pressed", String(id === "timeline"));
      control.disabled = id !== "timeline";
      this.sections.append(control);
    }
    this.dayTools = day;
    this.timelineLayout = layout;
    this.directory = element("div");
    this.main.append(header, this.sections, toolbar, this.status, this.error, this.weekRange, this.kpis, layout, this.directory);
    const style = element("style", STYLE);
    root.append(style, this.main);
    this.load();
  }

  loadMapStyle() {
    if (this.mapStyleReady) return this.mapStyleReady;
    const mapStyle = element("link");
    mapStyle.rel = "stylesheet";
    mapStyle.href = `${MAPLIBRE_ASSETS}/maplibre-gl.css`;
    mapStyle.integrity = "sha384-mnM9NG1099tBMNxdDQNDKIxYcn/fmqQXFJvbT5l1MsrWvzfxBEffceBsw75/cW2R";
    mapStyle.crossOrigin = "anonymous";
    this.mapStyleReady = new Promise((resolve) => {
      mapStyle.addEventListener("load", () => resolve(true), { once: true });
      mapStyle.addEventListener("error", () => {
        mapStyle.remove();
        this.mapStyleReady = null;
        resolve(false);
      }, { once: true });
    });
    this.shadowRoot.append(mapStyle);
    return this.mapStyleReady;
  }

  // The image URL carries an access token that Home Assistant rotates,
  // so read it from the live state whenever hass updates.
  updatePicture() {
    if (!this.picture) return;
    const url = this.pictureEntity
      ? this._hass?.states?.[this.pictureEntity]?.attributes?.entity_picture : null;
    if (!url) {
      this.picture.hidden = true;
      this.picture.removeAttribute("src");
      return;
    }
    if (this.picture.getAttribute("src") !== url) {
      this.picture.hidden = false;
      this.picture.src = url;
    }
    this.picture.alt = this.vehicle?.selectedOptions?.[0]?.textContent ?? "";
  }

  t(english, german) {
    return this.lang === "de" ? german : english;
  }

  async openSection(section, target) {
    if (this.customerView && !this.customerView.canLeave()) {
      this.vehicle.value = this.customerVehicle;
      return;
    }
    this.customerRequest = null;
    this.disposeTimeline?.();
    this.disposeTimeline = null;
    this.customerView?.destroy();
    this.customerView = null;
    this.section = section;
    for (const button of this.sections.children) {
      button.setAttribute("aria-pressed", String(button.dataset.section === section));
    }
    const active = section !== "timeline";
    this.exportButton.hidden = active;
    this.weekRange.hidden = true;
    this.dayTools.hidden = this.kpis.hidden = this.timelineLayout.hidden = active;
    this.directory.hidden = !active;
    this.directory.replaceChildren();
    this.error.textContent = "";
    if (!active) {
      if (target?.day) return this.setWeek(false, target.day);
      return this.load();
    }
    this.request = null;
    this.routeRequest = this.routeTarget = null;
    this.clearMap();
    const request = this.customerRequest = Symbol();
    const entry_id = this.customerVehicle = this.vehicle.value;
    this.status.textContent = this.t("Loading…", "Wird geladen…");
    try {
      const { mount } = await import("./customers.js?v=auto1");
      if (request !== this.customerRequest) return;
      const command = (args) => this._hass.callWS({type:"sunrise_ford_triplog/customers",entry_id,...args});
      this.customerView = mount(this.directory, {
        section, target, command,
        timeZone: this._hass.config.time_zone,
        navigate: (tab, next) => this.openSection(tab, next),
      });
    } catch (error) {
      if (request === this.customerRequest) this.error.textContent = error.message ?? String(error);
    } finally {
      if (request === this.customerRequest) this.status.textContent = "";
    }
  }

  button(label, action, className) {
    const button = element("button", label, className);
    button.type = "button";
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      action(event);
    });
    return button;
  }

  iconButton(iconName, label, action) {
    const button = this.button(null, action, "icon");
    button.setAttribute("aria-label", label);
    button.title = label;
    button.append(icon(iconName));
    return button;
  }

  setWeek(week, date) {
    this.week = week;
    if (date) {
      this.day.value = date;
      this.followToday = date === this.localDate?.();
    }
    this.updatePeriod();
    return this.load();
  }

  updatePeriod() {
    [...this.period.children].forEach((button, i) => {
      button.setAttribute("aria-pressed", String(this.week === Boolean(i)));
    });
    const step = this.week ? 7 : 1;
    this.dateNav.replaceChildren(
      this.iconButton("mdi:chevron-left", this.week ? this.t("Previous week", "Vorherige Woche") : this.t("Previous day", "Vorheriger Tag"), () => this.shiftDay(-step)),
      this.day,
      this.iconButton("mdi:chevron-right", this.week ? this.t("Next week", "Nächste Woche") : this.t("Next day", "Nächster Tag"), () => this.shiftDay(step)),
      this.button(this.week ? this.t("This week", "Diese Woche") : this.t("Today", "Heute"), () => {
        this.day.value = "";
        this.followToday = true;
        this.load();
      }),
    );
  }

  shiftDay(days) {
    this.followToday = false;
    if (!this.week && this.neighbors) {
      const target = days < 0 ? this.neighbors.previous : this.neighbors.next;
      if (target) {
        this.day.value = target;
        this.load();
      }
      return;
    }
    const current = this.day.value ? new Date(`${this.day.value}T12:00:00`) : new Date();
    current.setDate(current.getDate() + days);
    const pad = (value) => String(value).padStart(2, "0");
    this.day.value = `${current.getFullYear()}-${pad(current.getMonth() + 1)}-${pad(current.getDate())}`;
    this.load();
  }

  number(value, digits = 1) {
    return new Intl.NumberFormat(this.lang, { maximumFractionDigits: digits }).format(value);
  }

  measure(value, speed = false) {
    if (value == null || value === "" || !Number.isFinite(Number(value))) return null;
    const miles = this.units.value === "mi";
    const unit = speed ? (miles ? "mph" : "km/h") : this.units.value;
    return this.number(Number(value) / (miles ? KM_PER_MILE : 1)) + " " + unit;
  }

  money(value, currency) {
    if (value == null) return null;
    try {
      return new Intl.NumberFormat(this.lang, { style: "currency", currency: currency || "CHF" }).format(value);
    } catch {
      return `${this.number(value, 2)} ${currency ?? ""}`.trim();
    }
  }

  async load() {
    if (this.section && this.section !== "timeline") return this.openSection(this.section);
    const request = Symbol();
    this.request = request;
    this.status.textContent = this.t("Loading…", "Wird geladen…");
    this.error.textContent = "";
    this.routeRequest = null;
    this.routeTarget = null;
    this.clearMap();
    this.exportButton.disabled = true;
    this.dateNav.querySelectorAll(".icon").forEach(button => {button.disabled = true;});
    const query = { type: "sunrise_ford_triplog/logbook" };
    if (this.week) query.period = "week";
    if (this.vehicle.value) query.entry_id = this.vehicle.value;
    if (this.day.value) query.date = this.day.value;

    try {
      const [data, ui] = await Promise.all([this._hass.callWS(query), import("./customers.js?v=auto1")]);
      if (request !== this.request) return;
      this.vehicle.replaceChildren();
      for (const [id, name] of Object.entries(data.vehicles)) {
        const option = element("option", String(name).replace(/^Ford Triplog\s*[–-]\s*/, ""));
        option.value = id;
        this.vehicle.append(option);
      }
      this.vehicle.value = data.entry_id ?? "";
      for (const btn of this.sections.children) btn.disabled = !data.entry_id && btn.dataset.section !== "timeline";
      if (data.directory_warning) this.error.textContent = "Customer names unavailable. Check the customer directory.";
      this.day.value = data.date;
      this.neighbors = data.neighbors;
      this.dateNav.querySelectorAll(".icon").forEach((button, i) => {
        button.disabled = Boolean(!this.week && this.neighbors && !this.neighbors[i ? "next" : "previous"]);
      });
      this.pictureEntity = data.vehicle_picture_entity ?? null;
      this.updatePicture();
      this.status.textContent = "";
      this.weekRange.hidden = !this.week;
      if (this.week) {
        const fmt = new Intl.DateTimeFormat(this.lang, { month:"short", day:"numeric", year:"numeric" });
        this.weekRange.textContent = fmt.formatRange(new Date(data.days[0]+"T12:00"), new Date(data.days[6]+"T12:00"));
      }
      this.kpis.setAttribute("aria-label", this.week ? this.t("Week summary", "Wochenübersicht") : this.t("Day summary", "Tagesübersicht"));
      this.timelineLayout.hidden = false;
      this.assignTripColors(data.rows);
      this.renderSummary(data.rows);
      this.exportQuery = {...query, entry_id: data.entry_id, date: data.date};
      this.exportButton.disabled = !data.entry_id || data.directory_warning || !data.rows.some(r => !r.continuation);
      this.disposeTimeline?.();
      const stamp = new Intl.DateTimeFormat(this.lang, {
        timeZone:this._hass.config.time_zone, month:"short", day:"numeric", hour:"numeric", minute:"2-digit"
      });
      this.disposeTimeline = ui.mountTimeline(this.timeline, {
        rows:data.rows, days:data.days ?? [data.date], ignored:data.ignored ?? [],
        host:{
          stamp:s => stamp.format(new Date(s)), name:endpointName,
          t:this.t.bind(this), duration:this.duration.bind(this), measure:this.measure.bind(this),
          money:this.money.bind(this), edit:this.editRow.bind(this),
          navigate:(section, target) => {
            this.openSection(section, target);
            this.sections.scrollIntoView({block:"nearest"});
          },
          route:(trip,label) => this.showRoute({trip_id:trip.trip_id, start_time:trip.start_time,label}),
          day:day => { this.setWeek(false,day); this.period.firstChild.focus(); },
        }
      });
      this.renderMapCard(data);
    } catch (error) {
      if (request !== this.request) return;
      this.status.textContent = "";
      this.weekRange.hidden = this.kpis.hidden = this.timelineLayout.hidden = true;
      this.neighbors = null;
      this.dateNav.querySelectorAll(".icon").forEach(button => {button.disabled = false;});
      this.error.textContent = error.message ?? String(error);
      if (error.code === "not_found") this.vehicle.replaceChildren();
    }
  }

  renderSummary(rows) {
    const trips = rows.filter((row) => row.type === "trip");
    const sum = (items, key) => items.reduce((total, item) => total + (Number(item[key]) || 0), 0);
    const distance = sum(trips, "distance_km");
    const driving = sum(trips, "duration_seconds");
    const visits = rows.filter(r => r.type === "stop" && !r.continuation && r.duration_seconds != null && r.match?.kind === "customer");
    const tiles = [
      [this.t("Customer hours", "Kundenstunden"), visits.length ? (sum(visits, "duration_seconds")/3600).toFixed(2) : null],
      [this.t("Normal / Off hours", "Regulär / Außerhalb"), visits.length ?
        [sum(visits,"normal_seconds"),sum(visits,"off_seconds")].map(s => (s/3600).toFixed(2)).join(" / ") : null],
      [this.t("Distance", "Distanz"), trips.length ? this.measure(distance) : null],
      [this.t("Driving time", "Fahrzeit"), driving ? this.duration(driving) : null],
    ].filter(([, value]) => value);
    this.kpis.replaceChildren(...tiles.map(([label, value]) => {
      const tile = element("div", null, "kpi");
      tile.append(element("span", label), element("b", value));
      return tile;
    }));
    this.kpis.hidden = !tiles.length;
  }

  assignTripColors(rows) {
    this.tripColors = new Map();
    rows.filter((row) => row.trip_id).forEach((row, index) => {
      this.tripColors.set(row.trip_id, TRIP_COLORS[index % TRIP_COLORS.length]);
    });
  }

  clock(value) {
    return new Intl.DateTimeFormat(this.lang, {
      timeStyle: "short", timeZone: this._hass.config.time_zone,
    }).format(new Date(value));
  }

  exportDialog() {
    const query = this.exportQuery;
    const dialog = element("dialog",null,"export-dialog");
    dialog.setAttribute("aria-label",this.t("Export activity","Aktivität exportieren"));
    const heading = this.week ? this.weekRange.textContent : query.date;
    const note = element("p",this.t(
      "Visits count once on their arrival date. Normal hours are weekdays from 9 AM to 5 PM. Incomplete visits have blank hours.",
      "Aufenthalte zählen am Ankunftstag. Regulär ist Mo–Fr, 9–17 Uhr. Unvollständige Zeiten bleiben leer."
    ));
    const actions = element("div",null,"actions");
    const error = element("p");
    error.setAttribute("role","alert");
    const download = async kind => {
      for (const button of actions.children) button.disabled = true;
      try {
        const result = await this._hass.callWS({...query,export:kind});
        if (!dialog.open) return;
        const bytes = Uint8Array.from(atob(result.file), c => c.charCodeAt(0));
        const type = kind === "csv" ? "text/csv" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        const link = element("a");
        link.download = result.name;
        link.href = URL.createObjectURL(new Blob([bytes],{type}));
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href),30000);
        dialog.close();
      } catch (reason) {
        error.textContent = reason.message ?? String(reason);
        for (const button of actions.children) button.disabled = false;
      }
    };
    actions.append(this.button("Excel (.xlsx)",()=>download("xlsx"),"primary"),this.button("CSV",()=>download("csv")),
      this.button(this.t("Cancel","Abbrechen"),()=>dialog.close()));
    dialog.append(element("h2",this.t("Export","Exportieren")+" · "+heading),note,actions,error);
    dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    this.main.append(dialog);
    dialog.showModal();
  }

  renderMapCard(data) {
    this.mapCard.replaceChildren();
    this.publicLines = new Map();
    this.pathData = null;
    const journeys = (data.journeys ?? []).filter((journey) => journey.has_trips);
    const trips = data.rows.filter((row) => row.trip_id);
    this.mapJourneys = journeys;
    this.mapTrips = trips;
    this.parkedSites = data.rows.filter(r => r.type==="stop" && r.points.some(p => p.coords)).map(r => ({
      start_coords:r.points.find(p=>p.coords).coords,start_match:{name:r.name, color:r.match?.color}
    }));
    if (!trips.length && this.parkedSites.length) {
      void this.showRoute({parked:true});
      return;
    }
    if (!journeys.length && !trips.length) {
      const message = this.week ? this.t("No drives this week.", "Keine Fahrten in dieser Woche.")
        : this.t("No route on this day.", "An diesem Tag gibt es keine Route.");
      this.mapCard.append(element("div", message, "map-empty"));
      return;
    }
    if ((this.week || trips.length > 1) && trips.length) {
      void this.showRoute({ week:this.week, day:!this.week });
      return;
    }
    const latest = trips.at(-1);
    void this.showRoute(journeys.length
      ? this.journeyTarget(journeys[0], 0, journeys.length)
      : { trip_id: latest.trip_id, start_time: latest.start_time });
  }

  journeyTarget(journey, index, count) {
    const date = this.week && journey.day ? new Intl.DateTimeFormat(this.lang, {weekday:"short"})
      .format(new Date(journey.day + "T12:00")) + " · " : "";
    return {
      journey_id: journey.journey_id,
      start_time: journey.start_time,
      label: date + (count > 1 ? `Journey ${index + 1}` : this.t("Whole journey", "Ganze Journey")),
    };
  }

  clearMap() {
    this.lookup?.abort();
    this.lookup = null;
    clearTimeout(this.mapTimeout);
    this.haMap?.remove();
    this.haMap = null;
    this.mapResize?.disconnect();
    this.routeMap?.remove();
    this.mapResize = null;
    this.routeMap = null;
  }

  basemapStyle() {
    if (this.mapMode === "dark" || this.mapMode === "light") return BASEMAP_STYLES[this.mapMode];
    return BASEMAP_STYLES[this._hass?.themes?.darkMode ? "dark" : "light"];
  }

  updateBasemap() {
    if (this.haMap) {
      this.haMap.themeMode = this.mapMode;
      return;
    }
    this.routeMap?.setStyle(this.basemapStyle(), { diff: false });
  }

  mapHeader(title) {
    const header = element("div", null, "map-header");
    const label = element("label", this.t("Map", "Karte"));
    const select = element("select");
    for (const [value, name] of [
      ["auto", this.t("Automatic", "Automatisch")],
      ["light", this.t("Light", "Hell")],
      ["dark", this.t("Dark", "Dunkel")],
      ["swiss-imagery", this.t("Aerial imagery (Switzerland)", "Luftbild Schweiz")],
      ["offline", this.t("Offline stops", "Offline-Stopps")],
    ]) {
      const option = element("option", name);
      option.value = value;
      select.append(option);
    }
    select.value = this.mapMode;
    select.addEventListener("change", () => {
      this.mapMode = select.value;
      try {
        localStorage.setItem(MAP_MODE_KEY, this.mapMode);
      } catch {
        // The selection remains active for this panel session.
      }
      if (this.routeTarget) void this.showRoute(this.routeTarget);
    });
    label.append(select);
    header.append(element("h2", title), label);
    return header;
  }

  mapButtons(target) {
    const journeys = this.mapJourneys ?? [];
    const buttons = element("div", null, "map-buttons");
    if (!target.week && !target.day && (this.week || this.mapTrips.length > 1)) {
      buttons.append(this.button(this.week ? this.t("All week", "Ganze Woche") : this.t("All day","Ganzer Tag"),
        () => this.showRoute({week:this.week, day:!this.week})));
    }
    journeys.forEach((journey, index) => {
      if (target.journey_id === journey.journey_id) return;
      const journeyTarget = this.journeyTarget(journey, index, journeys.length);
      const button = this.button(journeyTarget.label, () => this.showRoute(journeyTarget));
      button.prepend(icon("mdi:map-outline"));
      buttons.append(button);
    });
    return buttons.childElementCount ? buttons : null;
  }

  // MapLibre expression: color each drive like its timeline entry.
  routeColor() {
    const pairs = [...(this.tripColors ?? new Map())].flat();
    return pairs.length ? ["match", ["get", "trip_id"], ...pairs, TRIP_COLORS[0]] : TRIP_COLORS[0];
  }

  highlightTrip(tripId) {
    for (const node of this.timeline.querySelectorAll(".item.trip")) {
      node.classList.toggle("selected", Boolean(tripId) && node.dataset.tripId === tripId);
    }
  }

  showStops(sites) {
    const list = element("div", null, "stop-list");
    for (const site of sites) {
      const row = element("div");
      const marker = pinButton(site);
      const side = site.first && site.last ? this.t("Round trip", "Rundfahrt")
        : site.first ? this.t("Start", "Start") : site.last ? this.t("Arrival", "Ziel") : this.t("Stop", "Halt");
      const label = element("span", site.name);
      label.append(element("small", side + " · " + site.lat.toFixed(5) + ", " + site.lon.toFixed(5)));
      marker.disabled = true;
      row.append(marker, label);
      list.append(row);
    }
    return list;
  }

  estimateControl(trip, target, request, key) {
    const label = this.t("Estimate route","Route schätzen");
    const launch = this.button(label, () => {
      const dialog = element("dialog",null,"export-dialog");
      const note = this.t(
        "Send this drive’s start and end coordinates to routing.openstreetmap.de? The service logs requests. Names, times and mileage stay here.",
        "Start- und Zielkoordinaten dieser Fahrt an routing.openstreetmap.de senden? Der Dienst protokolliert Anfragen. Namen, Zeiten und Kilometer bleiben hier."
      );
      const cancel = this.button(this.t("Cancel","Abbrechen"),()=>dialog.close());
      const send = this.button(this.t("Send once","Einmal senden"),async () => {
        dialog.close();
        if (this.routeRequest !== request || this.mapMode === "offline") return;
        launch.disabled = true;
        launch.textContent = this.t("Estimating…","Berechnung…");
        const controller = this.lookup = new AbortController();
        const timer = setTimeout(()=>controller.abort(),10000);
        let feature;
        try {
          feature = await publicEstimate(trip, controller.signal);
        } catch {
          // Keep the endpoint map if routing is unavailable.
        } finally {
          clearTimeout(timer);
        }
        if (request !== this.routeRequest) return;
        if (!feature) {
          launch.disabled = false;
          launch.textContent = this.t("Unavailable · Retry","Nicht verfügbar · Wiederholen");
          return;
        }
        this.publicLines.set(trip.trip_id,feature);
        void this.showRoute(target);
      },"primary");
      const actions = element("div",null,"actions");
      actions.append(cancel,send);
      dialog.setAttribute("aria-label",label);
      dialog.append(element("h2",label),element("p",note),actions);
      dialog.addEventListener("close",()=>dialog.remove(),{once:true});
      this.mapCard.append(dialog);
      dialog.showModal();
    });
    key.append(launch);
  }

  async showRoute(target) {
    const request = Symbol();
    this.routeRequest = request;
    this.routeTarget = target;
    this.clearMap();
    this.highlightTrip(target.trip_id);
    const title = target.parked ? this.t("Stops","Stopps") : target.day ? this.t("Day · All stops","Tag · Alle Stopps") : target.week ? this.t("Week · All stops", "Woche · Alle Stopps") : target.journey_id
      ? (target.label ?? this.t("Whole journey", "Ganze Journey"))
      : `${this.t("Route", "Route")} · ${target.label ?? this.clock(target.start_time)}`;
    const status = element("p", this.t("Loading route…", "Route wird geladen…"));
    status.setAttribute("role", "status");
    const buttons = this.mapButtons(target);
    this.mapCard.replaceChildren(this.mapHeader(title), ...(buttons ? [buttons] : []), status);
    if (target.label && target.trip_id && (this._narrow || window.matchMedia("(max-width: 900px)").matches)) this.mapCard.scrollIntoView({ block: "nearest", behavior: "smooth" });

    const trips = target.parked ? this.parkedSites : target.week || target.day ? this.mapTrips : target.journey_id
      ? this.mapJourneys.find(j => j.journey_id === target.journey_id)?.map_trips ?? []
      : this.mapTrips.filter(row => row.trip_id === target.trip_id);
    const sites = stopsFor(trips, endpointName);
    let data = {features:[],history:[]};
    if (!target.parked && this.mapMode !== "offline") {
      try {
        const all = new Map(this.mapTrips.map(t=>[t.trip_id,t]));
        for (const journey of this.mapJourneys) {
          for (const trip of journey.map_trips ?? []) if (!all.has(trip.trip_id)) all.set(trip.trip_id,trip);
        }
        this.pathData ??= loadPaths(this._hass, this.vehicle.value, [...all.values()]);
        data = await this.pathData;
      } catch {
        if (this.routeRequest !== request) return;
        this.pathData = null;
        if (!sites.length) {
          status.textContent = this.t("Route unavailable.", "Route nicht verfügbar.");
          return;
        }
        status.before(element("small", this.t("Saved routes unavailable.", "Gespeicherte Routen nicht verfügbar.")));
      }
    }
    if (this.routeRequest !== request) return;
    const visible = new Set(trips.map(t=>t.trip_id));
    const saved = data.features.filter(f=>visible.has(f.properties.trip_id));
    if (this.mapMode !== "offline") {
      for (const [id,feature] of this.publicLines) {
        if (visible.has(id) && !saved.some(f=>f.properties.trip_id === id)) saved.push(feature);
      }
    }
    const paths = drivePaths(trips, saved, data.history);
    const route = {type:"FeatureCollection", features:[...saved,...paths.map(path=>({
      type:"Feature", properties:{trip_id:path.tripId,direct_line:true},
      geometry:{type:"LineString",coordinates:path.points.map(({point:[lat,lon]})=>[lon,lat])}
    }))]};
    const key = element("div",null,"route-key");
    if (saved.some(f=>f.properties.estimated)) {
      key.append(element("strong",this.t("Estimated route","Geschätzte Route")));
      const attribution = element("a","© OpenStreetMap");
      attribution.href = "https://www.openstreetmap.org/copyright";
      attribution.target = "_blank";
      attribution.rel = "noopener noreferrer";
      key.append(attribution);
      if (saved.some(f=>f.properties.public_osrm)) {
        const fix = element("a",this.t("Fix the map","Karte verbessern"));
        fix.href = "https://www.openstreetmap.org/fixthemap";
        fix.target = "_blank";
        fix.rel = "noopener noreferrer";
        key.append(element("span","OSRM · FOSSGIS"),fix);
      }
    }
    if (paths.length) key.append(element("span",this.t("Amber lines connect GPS points. Actual roads may differ.", "Orange Linien verbinden GPS-Punkte. Straßenverlauf kann abweichen.")));
    if (!saved.length && trips.length === 1 && canEstimate(trips[0]) && this.mapMode !== "offline") {
      this.estimateControl(trips[0], target, request, key);
    }
    if (key.childElementCount) status.before(key);
    if (!route.features.length && !sites.length) {
      status.textContent = this.t("No route or coordinates recorded.", "Keine Route oder Koordinaten gespeichert.");
      return;
    }
    const list = this.showStops(sites);
    if (sites.length) this.mapCard.append(list);
    const offline = () => {
      if (this.routeRequest !== request) return;
      this.routeRequest = null;
      this.clearMap();
      this.mapCard.querySelector(".route-map")?.remove();
      this.mapCard.querySelector(".fit-stops")?.remove();
      if (sites.length) {
        list.querySelectorAll("button").forEach(button => { button.disabled = true; button.onclick = null; });
        list.before(overview(sites, title, route.features));
      }
      if (this.mapMode === "offline") status.remove();
      else {
        status.replaceChildren(this.t("Street map unavailable. ", "Straßenkarte nicht verfügbar. "),
          this.button(this.t("Retry", "Erneut versuchen"), () => this.showRoute(target)));
      }
    };
    if (this.mapMode === "offline") return offline();
    status.textContent = this.t("Loading map…", "Karte wird geladen…");
    const view = { title, sites, request, list, status, offline };
    try {
      if (!saved.length && this.mapMode !== "swiss-imagery" && await this.showNativeStops(view, paths)) return;
      if (request === this.routeRequest) await this.showStreetRoute(view, route);
    } catch {
      offline();
    }
  }

  async showNativeStops({ title, sites, request, list, status, offline }, paths) {
    const map = await nativeStopMap(sites, this.mapMode, (index) => {
      select(index);
      const row = list.children[index];
      list.scrollTop += row.getBoundingClientRect().top - list.getBoundingClientRect().top;
    });
    if (!map || request !== this.routeRequest) return false;
    if (paths.length) {
      if (!("paths" in map) || !map.fitBounds) return false;
      map.paths = paths.map(path=>({...path,name:this.t("Approximate path","Ungefähre Strecke")}));
    }
    const bounds = [...sites.map(s=>[s.lat,s.lon]), ...paths.flatMap(p=>p.points.map(pt=>pt.point))];
    const fit = () => paths.length ? map.fitBounds(bounds,{zoom:16}) : map.fitMap({unpause_autofit:true});
    this.haMap = map;
    map.className = "route-map";
    map.setAttribute("aria-label", title);
    const select = (index) => {
      map.editableLocations.forEach((pin, i) => {
        pin.element.selected = i === index;
        if (i === index) list.children[i].setAttribute("aria-current", "location");
        else list.children[i].removeAttribute("aria-current");
      });
      if (index == null) fit();
      else map.setView(map.editableLocations[index].location, 16);
    };
    map.addEventListener("editing-available-changed", () => {
      if (request !== this.routeRequest) return;
      clearTimeout(this.mapTimeout);
      status.remove();
      if (paths.length) fit();
      const reset = this.button(this.t("Fit stops", "Alle Stopps"), () => select(null));
      this.mapCard.querySelector(".map-header").append(reset);
      list.querySelectorAll("button").forEach((button, index) => {
        button.disabled = false;
        button.onclick = () => select(index);
      });
    }, {once:true});
    this.mapTimeout = setTimeout(offline, 15000);
    status.after(map);
    return true;
  }

  async showStreetRoute({ title, sites, request, list, status, offline }, route) {
    const recorded = route.features.length > 0;
    this.mapTimeout = setTimeout(offline, 15000);
    const [styleReady, library] = await Promise.all([this.loadMapStyle(), loadMapLibrary()]);
    if (this.routeRequest !== request) return;
    if (!styleReady) return offline();

    const container = element("div", null, "route-map");
    container.setAttribute("aria-label", title);
    status.after(container);
    const bounds = new library.LngLatBounds();
    for (const site of sites) bounds.extend([site.lon, site.lat]);
    for (const feature of route.features) {
      for (const coordinate of feature.geometry.coordinates) bounds.extend(coordinate);
    }
    // Leave the lower edge clear for the map attribution control.
    const fitOptions = {
      padding: { top: 38, right: 32, bottom: 62, left: 32 },
      maxZoom: 17, animate: false,
    };
    const map = new library.Map({
      container, style: this.basemapStyle(),
      ...(!recorded && sites.length === 1 ? {center:[sites[0].lon,sites[0].lat],zoom:16} : {bounds}),
      fitBoundsOptions: fitOptions,
      maxZoom: 19, scrollZoom: true,
    });
    map.scrollZoom.setWheelZoomRate(0.005);
    // Re-fit the route when the map's size settles (sticky column,
    // panel layout), until the user pans or zooms themselves.
    let userMoved = false;
    const markMoved = (event) => { if (event.originalEvent) userMoved = true; };
    map.on("movestart", markMoved);
    map.on("zoomstart", markMoved);
    const refit = () => {
      map.resize();
      if (!userMoved && (recorded || sites.length > 1)) map.fitBounds(bounds, fitOptions);
    };
    this.routeMap = map;
    const reset = this.button(this.t("Fit stops","Alle Stopps"), () => {
      userMoved = false;
      if (!recorded && sites.length === 1) {
        map.jumpTo({center:[sites[0].lon,sites[0].lat],zoom:16});
      } else {
        refit();
      }
    });
    reset.className = "fit-stops";
    this.mapCard.querySelector(".map-header").append(reset);
    addMarkers(library, map, sites);
    list.querySelectorAll("button").forEach((button, i) => {
      button.disabled = false;
      button.onclick = () => {
        userMoved = true;
        map.jumpTo({center:[sites[i].lon,sites[i].lat],zoom:16});
      };
    });
    map.addControl(new library.NavigationControl({ showCompass: false }), "top-left");
    map.on("style.load", () => {
      if (this.routeRequest !== request) return;
      if (this.mapMode === "swiss-imagery") {
        map.addSource("triplog-imagery", {
          type: "raster", tiles: [SWISS_IMAGERY], tileSize: 256, minzoom: 8, maxzoom: 19,
          bounds: [5.95, 45.8, 10.5, 47.82],
          attribution: '<a href="https://www.swisstopo.admin.ch/">© swisstopo</a>',
        });
        const firstLabel = map.getStyle().layers.find((layer) => layer.type === "symbol");
        map.addLayer({ id: "triplog-imagery", type: "raster", source: "triplog-imagery" }, firstLabel?.id);
      }
      if (recorded) map.addSource("triplog-route", { type: "geojson", data: route });
      for (const kind of recorded ? ["recorded","estimated","direct"] : []) {
        const direct = kind === "direct", estimate = kind === "estimated";
        map.addLayer({
          id: "triplog-route-" + kind,
          type: "line",
          source: "triplog-route",
          filter: ["all",
            ["==", ["coalesce", ["get", "direct_line"], false], direct],
            ["==", ["coalesce", ["get", "estimated"], false], estimate]],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": direct ? "#dd8415" : estimate ? "#149b99" : this.routeColor(),
            "line-width": direct ? 3 : 4,
            ...(direct || estimate ? { "line-dasharray": estimate ? [3, 1.5] : [2, 2] } : {}),
          },
        });
      }
      clearTimeout(this.mapTimeout);
      status.remove();
      refit();
    });
    map.on("error", () => {
      if (this.routeRequest === request && status.isConnected) {
        offline();
      }
    });
    this.mapResize = new ResizeObserver(refit);
    this.mapResize.observe(container);
  }

  duration(seconds) {
    if (seconds > 0 && seconds < 60) return "< 1 min";
    const minutes = Math.round(seconds / 60);
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor(minutes / 60) % 24;
    return [
      days && days + " " + (days === 1 ? this.t("day", "Tag") : this.t("days", "Tage")),
      hours && hours + " " + this.t("hr", "Std."),
      minutes % 60 && minutes % 60 + " min",
    ].filter(Boolean).join(" ") || "0 min";
  }

  form(container, title, save) {
    const form = element("form");
    form.append(element("h2", title));
    const error = element("p");
    error.setAttribute("role", "alert");
    const actions = element("div", null, "actions");
    const submit = element("button", this.t("Save", "Speichern"), "primary");
    const cancel = this.button(this.t("Cancel", "Abbrechen"), () => form.remove());
    actions.append(submit, cancel);
    form.addEventListener("click", (event) => event.stopPropagation());
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submit.disabled = true;
      cancel.disabled = true;
      error.textContent = "";
      try {
        await save(new FormData(form));
        await this.load();
      } catch (reason) {
        error.textContent = reason.message ?? String(reason);
        submit.disabled = false;
        cancel.disabled = false;
      }
    });
    container.querySelector("form")?.remove();
    container.append(form);
    return { form, finish: () => {
      form.append(actions, error);
      form.querySelector("input")?.focus();
    } };
  }

  editRow(row, container) {
    const entry_id = this.vehicle.value;
    const details = row.details ?? row;
    const data = { entry_id };
    const title = this.t("Edit stop", "Halt bearbeiten");
    const { form, finish } = this.form(container, title, async (values) => {
      const total = values.get("cost_total");
      const currency = values.get("currency").trim().toUpperCase();
      if (total !== "" && !/^[A-Z]{3}$/.test(currency)) {
        throw new Error(this.t("Enter a three-letter currency.", "Währung mit drei Buchstaben eingeben."));
      }
      await this._hass.callService("sunrise_ford_triplog", "edit_pause", {
        ...data, journey_id: row.journey_id, pause_id: row.pause_id,
        title: values.get("title"), category: values.get("category"),
        location: values.get("location"), note: values.get("note"),
        cost_total: total === "" ? null : Number(total), currency: currency || null,
      });
    });
    field(form, "title", this.t("Title", "Titel"), "text", details.title);
    field(form, "category", this.t("Category", "Kategorie"), "text", details.category);
    const location = field(form, "location", this.t("Location", "Ort"), "text", details.location);
    location.maxLength = 200;
    location.placeholder = row.detected_location ?? "";
    field(form, "note", this.t("Note", "Notiz"), "text", details.note).maxLength = 2000;
    field(form, "cost_total", this.t("Total cost", "Gesamtkosten"), "number", details.cost_total);
    field(form, "currency", this.t("Currency", "Währung"), "text", details.currency).maxLength = 3;
    finish();
  }
}

if (!customElements.get(elementName)) customElements.define(elementName, FordTriplogLogbook);
