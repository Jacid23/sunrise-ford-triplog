import { stopsFor, overview, pinButton, addMarkers } from "./trip-map.js?v=31001";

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
// One color per drive, shared by the timeline and the map.
const TRIP_COLORS = ["#ff304f", "#2f7ff5", "#f59f00", "#12b886", "#ae3ec9", "#00a2c7", "#e8590c", "#5c7cfa"];
const ICONS = {
  trip: "mdi:car",
  pause: "mdi:map-marker-outline",
};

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
  .customer-link { padding:.25rem .65rem; font-size:.86rem; overflow-wrap:anywhere; text-align:left; }
  .customer-link::before { content:""; width:.55rem; height:.55rem; border-radius:50%; flex:none;
    background:var(--customer-color,var(--tl-accent)); }
  .chip.customer { border-inline-start:4px solid var(--customer-color); color:inherit; }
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
  select:focus-visible, input:focus-visible, button:focus-visible, .card:focus-visible {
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
  .layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 1rem; align-items: start; }
  .map-column { position: sticky; top: 1rem; }
  @media (max-width: 900px) {
    .layout { grid-template-columns: minmax(0, 1fr); }
    .map-column { position: static; order: -1; }
  }
  .timeline { list-style: none; margin: 0; padding: 0; position: relative; }
  .timeline::before { content: ""; position: absolute; left: 4.15rem; top: .5rem; bottom: .5rem;
    width: 2px; background: var(--tl-line); }
  .item { display: grid; grid-template-columns: 3.1rem 2.2rem minmax(0, 1fr); gap: 0 .5rem;
    align-items: start; padding: .3rem 0; }
  .time { font-size: .85rem; color: var(--tl-muted); text-align: right; padding-top: .55rem;
    font-variant-numeric: tabular-nums; }
  .dot { position: relative; z-index: 1; width: 2.2rem; height: 2.2rem; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; box-sizing: border-box;
    background: var(--tl-card); border: 2px solid var(--tl-line); color: var(--tl-muted); }
  .dot ha-icon { --mdc-icon-size: 18px; }
  .trip .dot { border-color: var(--trip-color, var(--tl-accent)); color: var(--trip-color, var(--tl-accent)); }
  .trip.selected .card { border-color: var(--trip-color, var(--tl-accent)); box-shadow: inset 3px 0 0 var(--trip-color, var(--tl-accent)); }
  .card { background: var(--tl-card); border: 1px solid var(--tl-line); border-radius: var(--tl-radius);
    padding: .65rem .85rem; min-width: 0; }
  .trip .card { cursor: pointer; }
  .trip .card:hover { border-color: var(--tl-muted); }
  .title { font-weight: 500; overflow-wrap: anywhere; }
  .chips { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: .4rem; }
  .chip { font-size: .8rem; padding: .1rem .5rem; border-radius: 999px; background: var(--tl-soft);
    color: var(--tl-muted); white-space: nowrap; }
  .line { padding-top: .5rem; display: flex; flex-wrap: wrap; align-items: center; gap: .25rem .6rem; min-width: 0; }
  .line .label { font-weight: 500; }
  .line .meta { color: var(--tl-muted); overflow-wrap: anywhere; }
  .line .note { width: 100%; color: var(--tl-muted); font-style: italic; }
  .line > button.icon { margin-left: auto; }
  .line form, .line .actions { width: 100%; }
  .actions { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .2rem; }
  details { margin-top: .4rem; }
  summary { cursor: pointer; color: var(--tl-accent); font-size: .9rem; width: fit-content; }
  dl { display: grid; grid-template-columns: auto 1fr; gap: .3rem .9rem; margin: .5rem 0 0; font-size: .9rem; }
  dt { color: var(--tl-muted); }
  dd { margin: 0; overflow-wrap: anywhere; }
  .map-card { background: var(--tl-card); border: 1px solid var(--tl-line); border-radius: var(--tl-radius); padding: .75rem; }
  .map-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .5rem; margin-bottom: .6rem; }
  .map-header label { display: flex; align-items: center; gap: .4rem; font-size: .9rem; color: var(--tl-muted); }
  .map-buttons { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .6rem; max-height:8rem; overflow:auto; }
  .route-map { height: clamp(18rem, 60vh, 38rem); border-radius: 10px; overflow: hidden; background: var(--tl-soft); }
  .stop-overview { width:100%; display:block; border-radius:10px; background-color:var(--tl-soft);
    background-image:linear-gradient(to right,var(--tl-line) 1px,transparent 1px),
      linear-gradient(var(--tl-line) 1px,transparent 1px); background-size:10% 16.6667%; }
  .stop-list { display:grid; gap:.35rem; margin-top:.65rem; max-height:13rem; overflow:auto; }
  .stop-list > div { display:flex; align-items:center; gap:.6rem; overflow-wrap:anywhere; font-size:.91rem; }
  button.stop-pin, button.stop-pin:hover { justify-content:center; width:2rem; height:2rem; min-height:2rem;
    padding:0; flex:none; background:#152d41; color:white; border:3px solid; border-radius:50%; font-weight:700; }
  .maplibregl-popup-content { color:#152d41; }
  .stop-list small { color:var(--tl-muted); display:block; }
  .map-notice { font-size:.85rem; color:var(--tl-muted); }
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
    this.updatePicture();
  }

  set narrow(value) {
    this._narrow = value;
    if (this.menu) this.menu.narrow = value;
  }

  connectedCallback() {
    if (this._hass && !this.main) this.start();
    else if (this.section && this.section !== "timeline") void this.openSection(this.section);
    else if (this.routeTarget) void this.showRoute(this.routeTarget);
  }

  disconnectedCallback() {
    this.customerView?.destroy();
    this.customerView = null;
    this.customerRequest = null;
    this.routeRequest = null;
    this.clearMap();
  }

  start() {
    this.lang = this._hass.language?.startsWith("de") ? "de" : "en";
    this.mapMode = "auto";
    try {
      const saved = localStorage.getItem(MAP_MODE_KEY);
      if (["auto", "light", "dark", "swiss-imagery"].includes(saved)) this.mapMode = saved;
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
    this.day.addEventListener("change", () => { if (this.day.value) this.load(); });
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
    toolbar.append(this.vehicle, day);

    this.status = element("p");
    this.status.setAttribute("role", "status");
    this.error = element("p");
    this.error.setAttribute("role", "alert");
    this.kpis = element("section", null, "kpis");
    this.kpis.setAttribute("aria-label", this.t("Day summary", "Tagesübersicht"));

    const layout = element("div", null, "layout");
    const timelineColumn = element("section");
    timelineColumn.setAttribute("aria-label", this.t("Timeline", "Tagesablauf"));
    this.timeline = element("ol", null, "timeline");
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
    const mapStyle = element("link");
    mapStyle.rel = "stylesheet";
    mapStyle.href = `${MAPLIBRE_ASSETS}/maplibre-gl.css`;
    mapStyle.integrity = "sha384-mnM9NG1099tBMNxdDQNDKIxYcn/fmqQXFJvbT5l1MsrWvzfxBEffceBsw75/cW2R";
    mapStyle.crossOrigin = "anonymous";
    this.mapStyleReady = new Promise((resolve) => {
      mapStyle.addEventListener("load", () => resolve(true), { once: true });
      mapStyle.addEventListener("error", () => resolve(false), { once: true });
    });
    root.append(style, mapStyle, this.main);
    this.load();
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
    this.customerView?.destroy();
    this.customerView = null;
    this.section = section;
    for (const button of this.sections.children) {
      button.setAttribute("aria-pressed", String(button.dataset.section === section));
    }
    const active = section !== "timeline";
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
      const { mount } = await import("./customers.js?v=2");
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
    if (date) this.day.value = date;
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
        this.load();
      }),
    );
  }

  shiftDay(days) {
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
    const query = { type: "sunrise_ford_triplog/logbook" };
    if (this.week) query.period = "week";
    if (this.vehicle.value) query.entry_id = this.vehicle.value;
    if (this.day.value) query.date = this.day.value;

    try {
      const data = await this._hass.callWS(query);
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
      this.renderTimeline(data.rows, data.days);
      this.renderMapCard(data);
    } catch (error) {
      if (request !== this.request) return;
      this.status.textContent = "";
      this.weekRange.hidden = this.kpis.hidden = this.timelineLayout.hidden = true;
      this.error.textContent = error.message ?? String(error);
      if (error.code === "not_found") this.vehicle.replaceChildren();
    }
  }

  renderSummary(rows) {
    const trips = rows.filter((row) => row.type === "trip");
    const sum = (items, key) => items.reduce((total, item) => total + (Number(item[key]) || 0), 0);
    const distance = sum(trips, "distance_km");
    const driving = sum(trips, "duration_seconds");
    const tiles = [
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

  renderTimeline(rows, days) {
    this.timeline.replaceChildren();
    if (this.week) {
      const fmt = new Intl.DateTimeFormat(this.lang, { weekday:"long", month:"short", day:"numeric" });
      for (const day of days) {
        const entries = rows.filter(row => row.day === day);
        const trips = entries.filter(row => row.type === "trip");
        const distance = trips.reduce((sum, row) => sum + (Number(row.distance_km) || 0), 0);
        const date = fmt.format(new Date(day + "T12:00"));
        const heading = element("li", null, "day-heading");
        const button = this.button(date, () => {
          this.setWeek(false, day);
          this.period.firstChild.focus();
        });
        button.title = this.t("Open day", "Tag öffnen");
        const count = trips.length === 1 ? this.t("1 trip", "1 Fahrt") : trips.length + this.t(" trips", " Fahrten");
        button.append(element("small", trips.length ? count + " · " + this.measure(distance) : this.t("No drives", "Keine Fahrten")));
        heading.append(button);
        this.timeline.append(heading, ...entries.map(row => this.renderItem(row)));
      }
      return;
    }
    if (!rows.length) {
      this.timeline.append(element(
        "li",
        this.t("No drives on this day.", "An diesem Tag gibt es keine Fahrten."),
        "empty",
      ));
      return;
    }
    for (const row of rows) this.timeline.append(this.renderItem(row));
  }

  renderItem(row) {
    const item = element("li", null, `item ${row.type}`);
    if (row.trip_id) {
      item.dataset.tripId = row.trip_id;
      const color = this.tripColors?.get(row.trip_id);
      if (color) item.style.setProperty("--trip-color", color);
    }
    const time = element("div", this.clock(row.start_time), "time");
    const dot = element("div", null, "dot");
    dot.append(icon(ICONS[row.type] ?? "mdi:circle-small"));
    const body = row.type === "trip" ? this.renderTrip(row) : this.renderStop(row);
    item.append(time, dot, body);
    return item;
  }

  renderTrip(row) {
    const card = element("div", null, "card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    const from = endpointName(row, "start");
    const to = endpointName(row, "end");
    const title = from === to ? from : `${from} → ${to}`;
    card.setAttribute("aria-label", `${this.t("Show route", "Route anzeigen")}: ${title}`);
    card.append(element("div", title, "title"));
    const chips = element("div", null, "chips");
    for (const value of [
      this.measure(row.distance_km),
      row.duration_seconds == null ? null : this.duration(row.duration_seconds),
    ]) {
      if (value) chips.append(element("span", value, "chip"));
    }
    const linked = [row.end_match, row.start_match].filter(match => match?.id);
    const customer = linked.find(match => match.kind !== "place") ?? linked.find(match => match.category !== "home");
    if (customer?.id) {
      const context = customer.context === "personal" ? this.t("Personal", "Privat") : this.t("Work", "Arbeit");
      const category = customer.category === "work" ? "" : " · " + customer.category;
      const tag = element("span", context + category, "chip customer");
      tag.style.setProperty("--customer-color", customer.color);
      tag.title = customer.name;
      chips.append(tag);
    }
    card.append(chips, this.tripDetails(row));
    const select = () => this.showRoute({ trip_id: row.trip_id, start_time: row.start_time, label: title });
    card.addEventListener("click", (event) => {
      if (!row.trip_id || event.target.closest("details, form, button")) return;
      void select();
    });
    card.addEventListener("keydown", (event) => {
      if (row.trip_id && (event.key === "Enter" || event.key === " ") && event.target === card) {
        event.preventDefault();
        void select();
      }
    });
    return card;
  }

  renderStop(row) {
    const body = element("div", null, "line");
    const details = row.details ?? {};
    body.append(element("span", details.title || this.t("Stop", "Halt"), "label"));
    const meta = [
      row.duration_seconds == null ? null : this.duration(row.duration_seconds),
      details.location || row.detected_location,
      details.category,
      this.money(details.cost_total, details.currency),
    ].filter(Boolean).join(" · ");
    if (meta) body.append(element("span", meta, "meta"));
    const edit = this.iconButton("mdi:pencil-outline", this.t("Edit stop", "Halt bearbeiten"), () => this.editRow(row, body));
    edit.classList.add("ghost");
    body.append(edit);
    if (details.note) body.append(element("span", details.note, "note"));
    return body;
  }

  clock(value) {
    return new Intl.DateTimeFormat(this.lang, {
      timeStyle: "short", timeZone: this._hass.config.time_zone,
    }).format(new Date(value));
  }

  tripDetails(row) {
    const details = element("details");
    details.append(element("summary", this.t("Details", "Details")));
    const fields = element("dl");
    for (const [label, value] of [
      [this.t("From", "Start"), row.start_location],
      [this.t("To", "Ziel"), row.end_location],
      [this.t("Time", "Zeit"), row.end_time ? `${this.clock(row.start_time)}–${this.clock(row.end_time)}` : null],
      [this.t("Driving time", "Fahrzeit"), row.duration_seconds == null ? null : this.duration(row.duration_seconds)],
      [this.t("Average speed", "Ø Tempo"), this.measure(row.average_speed_kmh, true)],
    ]) {
      if (value != null && value !== "") fields.append(element("dt", label), element("dd", value));
    }
    details.append(fields);
    const actions = element("div", null, "actions");
    for (const side of ["start", "end"]) {
      const match = row[side + "_match"];
      const coords = row[side + "_coords"];
      const street = row[side + "_street"];
      const name = row[side + "_business"] || "";
      if (!match?.id && !coords && !street && !name) continue;
      const where = side === "start" ? this.t("From", "Start") : this.t("To", "Ziel");
      if (match?.id) {
        const link = this.button(where + " · " + match.name,
          () => this.openSection(match.kind === "place" ? "places" : "customers", {id:match.id}), "customer-link");
        link.style.setProperty("--customer-color", match.color);
        actions.append(link);
        continue;
      }
      const target = {points:[{coords, street, name:match?.name || name,
        via:match?.via, address:row[side + "_location"]}]};
      actions.append(this.button(where + " · " + this.t("Link known place", "Ort zuordnen"),
        () => this.openSection("places", target), "customer-link"));
      if (!match) actions.append(this.button(where + " · " + this.t("Link customer", "Kunde zuordnen"),
        () => this.openSection("customers", target), "customer-link"));
    }
    details.append(actions);
    return details;
  }

  renderMapCard(data) {
    this.mapCard.replaceChildren();
    const journeys = (data.journeys ?? []).filter((journey) => journey.has_trips);
    const trips = data.rows.filter((row) => row.trip_id);
    this.mapJourneys = journeys;
    this.mapTrips = trips;
    if (!journeys.length && !trips.length) {
      const message = this.week ? this.t("No drives this week.", "Keine Fahrten in dieser Woche.")
        : this.t("No route on this day.", "An diesem Tag gibt es keine Route.");
      this.mapCard.append(element("div", message, "map-empty"));
      return;
    }
    if (this.week && trips.length) {
      void this.showRoute({ week:true });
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
      this.updateBasemap();
    });
    label.append(select);
    header.append(element("h2", title), label);
    return header;
  }

  mapButtons(target) {
    const journeys = this.mapJourneys ?? [];
    const buttons = element("div", null, "map-buttons");
    if (this.week && !target.week && this.mapTrips.length) {
      buttons.append(this.button(this.t("All week", "Ganze Woche"), () => this.showRoute({week:true})));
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
      marker.addEventListener("click", () => {
        this.routeMap?.jumpTo({center:[site.lon,site.lat],zoom:16});
      });
      marker.disabled = true;
      row.append(marker, label);
      list.append(row);
    }
    return list;
  }

  async showRoute(target, streets = false) {
    const request = Symbol();
    this.routeRequest = request;
    this.routeTarget = target;
    this.clearMap();
    this.highlightTrip(target.trip_id);
    const title = target.week ? this.t("Week · All stops", "Woche · Alle Stopps") : target.journey_id
      ? (target.label ?? this.t("Whole journey", "Ganze Journey"))
      : `${this.t("Route", "Route")} · ${target.label ?? this.clock(target.start_time)}`;
    const status = element("p", this.t("Loading route…", "Route wird geladen…"));
    status.setAttribute("role", "status");
    const buttons = this.mapButtons(target);
    this.mapCard.replaceChildren(this.mapHeader(title), ...(buttons ? [buttons] : []), status);
    if (this._narrow && target.trip_id) this.mapCard.scrollIntoView({ block: "nearest", behavior: "smooth" });

    try {
      const route = target.week ? { features:[] } : await this._hass.callWS({
        type: "sunrise_ford_triplog/logbook/route", entry_id: this.vehicle.value,
        ...(target.journey_id ? { journey_id: target.journey_id } : { trip_id: target.trip_id }),
      });
      if (this.routeRequest !== request) return;
      const trips = target.week ? this.mapTrips : target.journey_id
        ? this.mapJourneys.find(j => j.journey_id === target.journey_id)?.map_trips ?? []
        : this.mapTrips.filter(row => row.trip_id === target.trip_id);
      const sites = stopsFor(trips, endpointName);
      const recorded = route.features.length > 0;
      if (!recorded && !sites.length) {
        status.textContent = this.t("No route or coordinates recorded.", "Keine Route oder Koordinaten gespeichert.");
        return;
      }
      const chart = sites.length ? overview(sites, title) : null;
      const list = this.showStops(sites);
      if (chart) this.mapCard.append(chart, list);
      if (!recorded) {
        const notice = element("p", target.week
          ? this.t("Select a trip to see its route.", "Fahrt auswählen, um die Route zu sehen.")
          : this.t("GPS stops only. No route recorded.", "Nur GPS-Punkte. Keine Route gespeichert."), "map-notice");
        status.before(notice);
        if (!streets) {
          status.replaceChildren(this.button(this.t("Load street map", "Straßenkarte laden"),
            () => this.showRoute(target, true)));
          status.append(element("span", this.t(" Uses external map tiles.", " Nutzt externe Kartenkacheln."), "map-notice"));
          return;
        }
      }
      const [styleReady, library] = await Promise.all([this.mapStyleReady, loadMapLibrary()]);
      if (this.routeRequest !== request) return;
      if (!styleReady) throw new Error(this.t("Map stylesheet could not be loaded.", "Kartenstil konnte nicht geladen werden."));

      const container = element("div", null, "route-map");
      container.setAttribute("aria-label", title);
      status.after(container);
      const bounds = new library.LngLatBounds();
      for (const site of sites) bounds.extend([site.lon, site.lat]);
      for (const feature of route.features) {
        for (const coordinate of feature.geometry.coordinates) bounds.extend(coordinate);
      }
      const fitOptions = { padding: 28, maxZoom: 17, animate: false };
      const map = new library.Map({
        container, style: this.basemapStyle(),
        ...(!recorded && sites.length === 1 ? {center:[sites[0].lon,sites[0].lat],zoom:16} : {bounds}),
        fitBoundsOptions: fitOptions,
        maxZoom: 19, scrollZoom: false,
      });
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
      addMarkers(library, map, sites);
      list.querySelectorAll("button").forEach(button => {
        button.disabled = false;
        button.addEventListener("click", () => { userMoved = true; });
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
        for (const direct of recorded ? [false, true] : []) {
          map.addLayer({
            id: direct ? "triplog-route-direct" : "triplog-route-recorded",
            type: "line",
            source: "triplog-route",
            filter: ["==", ["coalesce", ["get", "direct_line"], false], direct],
            layout: { "line-cap": "round", "line-join": "round" },
            paint: {
              "line-color": this.routeColor(), "line-width": 4,
              ...(direct ? { "line-dasharray": [2, 2] } : {}),
            },
          });
        }
        chart?.remove();
        status.remove();
        refit();
      });
      map.on("error", () => {
        if (this.routeRequest === request && status.isConnected) {
          status.textContent = this.t("Basemap could not be loaded.", "Grundkarte konnte nicht geladen werden.");
        }
      });
      this.mapResize = new ResizeObserver(refit);
      this.mapResize.observe(container);
    } catch (error) {
      if (this.routeRequest === request) {
        this.clearMap();
        this.mapCard.querySelector(".route-map")?.remove();
        status.textContent = error.message ?? String(error);
      }
    }
  }

  duration(seconds) {
    const minutes = Math.round(seconds / 60);
    const hours = Math.floor(minutes / 60);
    return hours ? `${hours} ${this.t("hr", "Std.")} ${minutes % 60} min` : `${minutes} min`;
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
