// Render locally first. Street tiles are optional when only endpoints exist.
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

function svg(tag, attrs, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (text != null) el.textContent = text;
  return el;
}

export function overview(sites, title) {
  const chart = svg("svg", {
    viewBox: "0 0 480 270",
    role: "img",
    "aria-label": title,
    class: "stop-overview",
  });
  const lats = sites.map((s) => s.lat);
  const mid = (Math.min(...lats) + Math.max(...lats)) / 2;
  const scaleX = Math.cos((mid * Math.PI) / 180);
  const xs = sites.map(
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
