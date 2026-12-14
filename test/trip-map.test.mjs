import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL(
    "../custom_components/sunrise_ford_triplog/frontend/trip-map.js",
    import.meta.url,
  ),
);
const {
  stopsFor,
  nativeStopMap,
  drivePaths,
  loadPaths,
  canEstimate,
  publicEstimate,
} = await import("data:text/javascript;base64," + source.toString("base64"));
const label = (row, side) => row[side + "_match"]?.name || side;

test("only a selected drive's two endpoints go to public routing", async (t) => {
  const trip = {
    trip_id: "private",
    start_coords: [1, 2],
    end_coords: [1.01, 2.01],
    end_time: "2026-01-01T14:00:00Z",
    distance_km: 4,
  };
  assert.equal(canEstimate({ ...trip, end_coords: trip.start_coords }), false);
  assert.equal(canEstimate({ ...trip, end_coords: null }), false);
  assert.equal(canEstimate({ ...trip, end_time: null }), false);
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.equal(options.credentials, "omit");
    assert.equal(options.redirect, "error");
    assert.equal(
      new URL(url).pathname,
      "/routed-car/route/v1/driving/2.000000,1.000000;2.010000,1.010000",
    );
    return {
      ok: true,
      json: async () => ({
        code: "Ok",
        routes: [
          {
            duration: 999,
            distance: 200,
            geometry: {
              type: "LineString",
              coordinates: [
                [2, 1],
                [2, 1.01],
                [2.01, 1.01],
              ],
            },
          },
        ],
      }),
    };
  });
  const lookup = await loadPaths(
    { callWS: async () => ({ features: [] }) },
    "test",
    [trip],
  );
  assert.equal(calls, 0);
  assert.equal(lookup.features.length, 0);
  const estimate = await publicEstimate(trip);
  assert.equal(estimate.properties.estimated, true);
  assert.equal(estimate.properties.distance, undefined);
  assert.equal(drivePaths([trip], [estimate]).length, 0);
  assert.equal(trip.distance_km, 4);
  assert.equal(calls, 1);
});

test("GPS paths use each drive's own times and leave saved tracks intact", async () => {
  const a = {
    trip_id: "a",
    start_time: "2026-02-02T12:00:00Z",
    end_time: "2026-02-02T12:20:00Z",
    start_coords: [1, 2],
    end_coords: [1.02, 2],
    distance_km: 3,
  };
  const b = {
    ...a,
    trip_id: "b",
    start_time: "2026-02-02T13:00:00Z",
    end_time: "2026-02-02T13:20:00Z",
  };
  const trips = [a, b];
  const fix = (minutes, latitude) => ({
    lu: Date.parse(a.start_time) / 1000 + minutes * 60,
    a: { latitude, longitude: 2 },
  });
  const calls = [];
  const hass = {
    callWS: async (msg) => {
      calls.push(msg);
      if (msg.type.endsWith("/route"))
        return {
          tracker: "device_tracker.test",
          features: [{ properties: { trip_id: "b" } }],
        };
      return {
        "device_tracker.test": [
          fix(-1, 1.005),
          fix(1, 70),
          fix(10, 1.01),
          fix(11, 1.01),
          fix(25, 1.015),
        ],
      };
    },
  };
  const data = await loadPaths(hass, "vehicle", trips);
  assert.deepEqual(calls[0].trip_ids, ["a", "b"]);
  assert.deepEqual(calls[1].entity_ids, ["device_tracker.test"]);
  const result = drivePaths(trips, data.features, data.history);
  assert.equal(result.length, 1);
  assert.deepEqual(
    result[0].points.map((p) => p.point),
    [
      [1, 2],
      [1.01, 2],
      [1.02, 2],
    ],
  );
  assert.equal(drivePaths(trips, []).length, 2);
  assert.equal(
    drivePaths([{ ...a, end_coords: a.start_coords }], []).length,
    0,
  );
  assert.equal(drivePaths([{ ...a, start_coords: null }], []).length, 0);
});

test("HA loads its map card on demand and receives static, labeled GPS positions", async (t) => {
  const elements = new Map();
  const map = new EventTarget();
  Object.assign(map, { editableLocations: [], setView() {}, fitMap() {} });
  const globals = {
    customElements: {
      get: (name) => elements.get(name),
      whenDefined: async (name) => elements.get(name),
    },
    window: {},
    document: {
      createElement: (name) =>
        name === "ha-map"
          ? map
          : {
              style: { setProperty() {} },
              setAttribute() {},
            },
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    globalThis[key] = value;
    t.after(() => {
      delete globalThis[key];
    });
  }
  const sites = stopsFor([{ start_coords: [5, -10] }], label);
  assert.equal(await nativeStopMap(sites, "auto", () => {}), null);
  let calls = 0;
  window.loadCardHelpers = async () => ({
    createCardElement(config) {
      assert.deepEqual(config, { type: "map", entities: [] });
      calls++;
      elements.set("ha-map", true);
      elements.set("ha-entity-marker", true);
    },
  });
  let selected;
  assert.equal(
    await nativeStopMap(sites, "dark", (index) => {
      selected = index;
    }),
    map,
  );
  assert.equal(map.themeMode, "dark");
  assert.equal(map.autoFit, true);
  const [pin] = map.editableLocations;
  assert.deepEqual(pin.location, [5, -10]);
  assert.equal(pin.locationEditable, false);
  assert.equal(pin.title, "start");
  map.dispatchEvent(
    Object.assign(new Event("editable-location-clicked"), {
      detail: { id: "1" },
    }),
  );
  assert.equal(selected, 0);
  await nativeStopMap(sites, "auto", () => {});
  assert.equal(calls, 1);
});

test("different stops keep their order, names and colors", () => {
  const trip = {
    start_coords: [1, 2],
    end_coords: [3, 4],
    end_match: { name: "Example, Unit B", color: "#abc123" },
  };
  const sites = stopsFor([trip], label);
  assert.equal(sites.length, 2);
  assert.equal(sites[0].first, true);
  assert.equal(sites[1].last, true);
  assert.equal(sites[1].name, trip.end_match.name);
  assert.equal(sites[1].color, trip.end_match.color);
});

test("a round trip reuses the starting pin", () => {
  const sites = stopsFor(
    [
      { start_coords: [0, 0], end_coords: [2, 3] },
      { start_coords: [2, 3], end_coords: [0, 0] },
    ],
    label,
  );
  assert.equal(sites.length, 2);
  assert.ok(sites[0].first && sites[0].last);
});

test("invalid points are omitted without losing a valid endpoint", () => {
  assert.equal(
    stopsFor([{ start_coords: [-91, 0], end_coords: [0, 181] }], label).length,
    0,
  );
  assert.equal(
    stopsFor([{ start_coords: [0, 0], end_coords: [NaN, 0] }], label).length,
    1,
  );
  assert.equal(stopsFor([{}], label).length, 0);
});
