import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL(
    "../custom_components/sunrise_ford_triplog/frontend/trip-map.js",
    import.meta.url,
  ),
);
const { stopsFor } = await import(
  "data:text/javascript;base64," + source.toString("base64")
);
const label = (row, side) => row[side + "_match"]?.name || side;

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
