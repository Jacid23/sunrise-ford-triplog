// Stop coordinates and friendly labels stay in the browser.
export function stopsFor(rows, labelFor) {
  const sites = new Map();
  for (const row of rows) {
    for (const side of ["start", "end"]) {
      const coords = row[side + "_coords"];
      if (!Array.isArray(coords) || coords.length !== 2) continue;
      const [lat, lon] = coords;
      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lon) ||
        Math.abs(lat) > 90 ||
        Math.abs(lon) > 180
      )
        continue;
      const key = lat + "/" + lon;
      const match = row[side + "_match"];
      if (!sites.has(key)) {
        sites.set(key, {
          lat,
          lon,
          color: match?.color || (side === "start" ? "#13796c" : "#3458b5"),
          labels: new Set(),
          number: sites.size + 1,
          first: false,
          last: false,
        });
      }
      const site = sites.get(key);
      site.first ||= row === rows[0] && side === "start";
      site.last ||= row === rows.at(-1) && side === "end";
      site.labels.add(labelFor(row, side));
    }
  }
  return Array.from(sites.values(), (site) => ({
    ...site,
    name: [...site.labels].join(" / "),
  }));
}

// Recorder timestamps are Unix seconds. Only use fixes from the selected
// vehicle and inside the drive. Never bridge a gap between two drives.
function validPoint(p) {
  return (
    Array.isArray(p) &&
    p.length === 2 &&
    p.every(Number.isFinite) &&
    Math.abs(p[0]) <= 90 &&
    Math.abs(p[1]) <= 180
  );
}

function meters(a, b) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b[0] - a[0]) * rad) / 2) ** 2 +
    Math.cos(a[0] * rad) *
      Math.cos(b[0] * rad) *
      Math.sin(((b[1] - a[1]) * rad) / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(Math.min(1, h)));
}

function hasTrack({ properties: p }) {
  return (
    !p.direct_line &&
    !(
      p.geometry_source === "raw" &&
      p.raw_point_count <= 2 &&
      !p.route_incomplete
    )
  );
}

export function drivePaths(trips, features, history = []) {
  const saved = new Set(
    features.filter(hasTrack).map((f) => f.properties.trip_id),
  );
  const paths = [];
  for (const trip of trips) {
    if (saved.has(trip.trip_id)) continue;
    const a = trip.start_coords,
      b = trip.end_coords;
    const start = Date.parse(trip.start_time),
      end = Date.parse(trip.end_time);
    if (!validPoint(a) || !validPoint(b) || !(end > start)) continue;
    const points = [{ point: a, timestamp: start }];
    for (const state of history) {
      const timestamp = state.lu * 1000;
      const prior = points.at(-1);
      if (!(timestamp > prior.timestamp && timestamp < end)) continue;
      const attrs = state.a;
      const point = [attrs?.latitude, attrs?.longitude];
      if (!validPoint(point) || attrs.gps_accuracy > 150) continue;
      const delta = meters(prior.point, point),
        rest = meters(point, b);
      if (
        delta < 25 ||
        rest < 25 ||
        delta > 150 + 0.06 * (timestamp - prior.timestamp) ||
        rest > 150 + 0.06 * (end - timestamp)
      )
        continue;
      if (
        trip.distance_km > 0 &&
        meters(a, point) + rest > trip.distance_km * 1300 + 300
      )
        continue;
      points.push({ point, timestamp });
    }
    if (points.length === 1 && meters(a, b) < 5) continue;
    points.push({ point: b, timestamp: end });
    paths.push({
      tripId: trip.trip_id,
      points,
      color: "#dd8415",
      fullDatetime: true,
    });
  }
  return paths;
}

export function canEstimate(trip) {
  const a = trip?.start_coords,
    b = trip?.end_coords;
  return Boolean(
    trip?.end_time &&
    validPoint(a) &&
    validPoint(b) &&
    a.some(Boolean) &&
    b.some(Boolean) &&
    meters(a, b) >= 25,
  );
}

let nextPublicLookup = 0;

// Invoked only by the explicit per-drive consent button. No automatic retries.
export async function publicEstimate(trip, signal) {
  if (!canEstimate(trip) || Date.now() < nextPublicLookup) return null;
  nextPublicLookup = Date.now() + 1100;
  const coords = [trip.start_coords, trip.end_coords]
    .map(([lat, lon]) => lon.toFixed(6) + "," + lat.toFixed(6))
    .join(";");
  const response = await fetch(
    "https://routing.openstreetmap.de/routed-car/route/v1/driving/" +
      coords +
      "?overview=full&geometries=geojson&steps=false&radiuses=250;250",
    {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "origin",
      signal,
    },
  );
  if (!response.ok) return null;
  const payload = await response.json();
  const geometry = payload?.routes?.[0]?.geometry;
  const line = geometry?.coordinates;
  if (
    payload?.code !== "Ok" ||
    geometry?.type !== "LineString" ||
    !Array.isArray(line) ||
    line.length < 2 ||
    !line.every(
      (p) => Array.isArray(p) && validPoint([p[1], p[0]]) && p.length === 2,
    ) ||
    meters(trip.start_coords, line[0].slice().reverse()) > 250 ||
    meters(trip.end_coords, line.at(-1).slice().reverse()) > 250 ||
    meters(line[0].slice().reverse(), line.at(-1).slice().reverse()) < 1
  )
    return null;
  return {
    type: "Feature",
    geometry: { type: "LineString", coordinates: line },
    properties: {
      trip_id: trip.trip_id,
      geometry_source: "estimated",
      estimated: true,
      public_osrm: true,
    },
  };
}

export async function loadPaths(hass, entry, trips) {
  const ids = trips.map((t) => t.trip_id).filter(Boolean);
  const features = [];
  let tracker;
  for (let i = 0; i < ids.length; i += 100) {
    const batch = ids.slice(i, i + 100);
    const response = await hass.callWS({
      type: "sunrise_ford_triplog/logbook/route",
      entry_id: entry,
      ...(batch.length === 1 ? { trip_id: batch[0] } : { trip_ids: batch }),
    });
    features.push(...response.features);
    tracker = response.tracker;
  }
  const tracks = features.filter(hasTrack);
  const saved = new Set(tracks.map((f) => f.properties.trip_id));
  const missing = trips.filter(
    (t) => !saved.has(t.trip_id) && t.start_time && t.end_time,
  );
  const start = Math.min(...missing.map((t) => Date.parse(t.start_time)));
  const end = Math.max(...missing.map((t) => Date.parse(t.end_time)));
  let history = [];
  if (tracker && end > start && end - start < 8 * 86400000) {
    try {
      const states = await hass.callWS({
        type: "history/history_during_period",
        entity_ids: [tracker],
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        minimal_response: false,
        no_attributes: false,
        significant_changes_only: false,
      });
      // Discard unrelated state attributes and duplicate fixes before caching.
      for (const { lu, a } of states[tracker] ?? []) {
        if (!a || !Number.isFinite(lu)) continue;
        const { latitude, longitude, gps_accuracy } = a;
        const prior = history.at(-1)?.a;
        if (
          prior &&
          latitude === prior.latitude &&
          longitude === prior.longitude &&
          gps_accuracy === prior.gps_accuracy
        )
          continue;
        history.push({ lu, a: { latitude, longitude, gps_accuracy } });
      }
    } catch {
      // History is optional and may be excluded or purged.
    }
  }
  return {
    features: tracks,
    history,
  };
}

function svg(tag, attrs, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (text != null) el.textContent = text;
  return el;
}

export function overview(sites, title, features = []) {
  const chart = svg("svg", {
    viewBox: "0 0 480 270",
    role: "img",
    "aria-label": title,
    class: "stop-overview",
  });
  const locations = [
    ...sites,
    ...features.flatMap((f) =>
      f.geometry.coordinates.map(([lon, lat]) => ({ lon, lat })),
    ),
  ];
  const lats = locations.map((s) => s.lat);
  const mid = (Math.min(...lats) + Math.max(...lats)) / 2;
  const scaleX = Math.cos((mid * Math.PI) / 180);
  const xs = locations.map(
    (s) => (((s.lon - sites[0].lon + 540) % 360) - 180) * scaleX,
  );
  const center = (Math.max(...xs) + Math.min(...xs)) / 2;
  const scale = Math.min(
    400 / Math.max(0.001, Math.max(...xs) - Math.min(...xs)),
    184 / Math.max(0.001, Math.max(...lats) - Math.min(...lats)),
  );
  chart.append(
    svg(
      "text",
      { x: 444, y: 25, fill: "currentColor", "font-size": 13 },
      "N ↑",
    ),
  );
  for (const feature of features) {
    const points = feature.geometry.coordinates.map(([lon, lat]) => {
      const x = (((lon - sites[0].lon + 540) % 360) - 180) * scaleX;
      return [240 + (x - center) * scale, 135 - (lat - mid) * scale].join(",");
    });
    chart.append(
      svg("polyline", {
        points: points.join(" "),
        fill: "none",
        stroke: feature.properties.direct_line
          ? "#dd8415"
          : feature.properties.estimated
            ? "#149b99"
            : "#3888df",
        "stroke-width": 2,
        "stroke-dasharray":
          feature.properties.direct_line || feature.properties.estimated
            ? "5 4"
            : "none",
      }),
    );
  }
  sites.forEach((site, i) => {
    const x = 240 + (xs[i] - center) * scale;
    const y = 135 - (site.lat - mid) * scale;
    const pin = svg("g", { transform: "translate(" + x + " " + y + ")" });
    pin.append(
      svg("title", {}, site.name),
      svg("circle", { r: 20, fill: site.color, opacity: 0.22 }),
      svg("circle", {
        r: 14,
        stroke: site.color,
        "stroke-width": 3,
        fill: "#152d41",
      }),
      svg(
        "text",
        {
          y: 5,
          fill: "white",
          "text-anchor": "middle",
          "font-size": 14,
          "font-weight": 700,
        },
        site.number,
      ),
    );
    chart.append(pin);
  });
  return chart;
}

export function pinButton(site) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "stop-pin";
  button.style.borderColor = site.color;
  button.textContent = String(site.number);
  button.setAttribute("aria-label", site.number + " · " + site.name);
  button.title = site.name;
  return button;
}

export function addMarkers(library, map, sites) {
  for (const site of sites) {
    const button = pinButton(site);
    const popup = new library.Popup({ offset: 20 }).setText(site.name);
    new library.Marker({ element: button })
      .setLngLat([site.lon, site.lat])
      .setPopup(popup)
      .addTo(map);
  }
}

// HA registers these elements lazily with the dashboard map card. Ask for
// that card once, without mounting it or creating entities for archived stops.
async function registerMap() {
  if (customElements.get("ha-map")) return true;
  if (!window.loadCardHelpers) return false;
  const helpers = await window.loadCardHelpers();
  if (!customElements.get("ha-map")) {
    helpers.createCardElement({ type: "map", entities: [] });
    await customElements.whenDefined("ha-map");
  }
  return true;
}

export async function nativeStopMap(sites, themeMode, select) {
  let timer;
  try {
    const available = await Promise.race([
      registerMap(),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve(false), 4000);
      }),
    ]);
    if (!available || !customElements.get("ha-entity-marker")) return null;
    const map = document.createElement("ha-map");
    if (!("editableLocations" in map) || !map.setView || !map.fitMap)
      return null;
    map.themeMode = themeMode;
    map.renderPassive = true;
    map.autoFit = true;
    map.zoom = 16;
    map.editableLocations = sites.map((site) => {
      const marker = document.createElement("ha-entity-marker");
      marker.entityName = String(site.number);
      marker.entityColor = site.color;
      marker.style.setProperty("--ha-marker-size", "36px");
      marker.style.setProperty("--ha-marker-font-size", "15px");
      marker.style.setProperty("--ha-marker-color", site.color);
      marker.setAttribute("aria-label", site.number + " · " + site.name);
      return {
        id: String(site.number),
        location: [site.lat, site.lon],
        element: marker,
        elementSize: [36, 36],
        title: site.name,
        activatable: true,
        locationEditable: false,
      };
    });
    map.addEventListener("editable-location-clicked", (event) => {
      const index = Number(event.detail.id) - 1;
      if (sites[index]) select(index);
    });
    return map;
  } catch {
    // Older frontends can use the standalone street map.
    return null;
  } finally {
    clearTimeout(timer);
  }
}
