import { type Visit, type Snapshot, type Stop } from "./model";

type Variant = { visit: Visit; count: number };
export type Group = {
  key: string;
  visit: Visit;
  count: number;
  total: number;
  longest: number;
  known: number;
  category: string;
  place: boolean;
  variants: Map<string, Variant>;
  search: string;
};

function destination(v: Visit) {
  if (v.customer) return "record:" + v.customer;
  if (v.via === "home") return "zone:home";
  if (v.via === "place") return "saved:" + v.name.toLowerCase();
  if (v.street) return "street:" + v.street.toLowerCase();
  if (v.business && v.address !== v.business)
    return "address:" + v.address.toLowerCase();
  return (
    "fix:" +
    v.address.toLowerCase() +
    "|" +
    (v.coords?.map((n) => n.toFixed(4)).join(",") ?? v.name)
  );
}

export function groupVisits(data: Snapshot) {
  const records = new Map(data.customers.map((c) => [c.id, c]));
  const groups = new Map<string, Group>();
  for (const v of data.visits) {
    if (v.side !== "end") continue;
    const c = records.get(v.customer || "");
    const key = destination(v);
    const g: Group = groups.get(key) ?? {
      key,
      visit: v,
      count: 0,
      total: 0,
      longest: 0,
      known: 0,
      category:
        c?.timelineCategory ||
        (v.via === "home" ? "home" : v.via === "place" ? "place" : "unlinked"),
      place: c?.kind === "place" || v.via === "home" || v.via === "place",
      variants: new Map<string, Variant>(),
      search: c?.timelineAliases.join(" ") ?? "",
    };
    g.count++;
    g.total += v.seconds || 0;
    g.longest = Math.max(g.longest, v.seconds || 0);
    if (v.seconds !== null) g.known++;
    if (Date.parse(v.time) > Date.parse(g.visit.time)) g.visit = v;
    const addr = v.street || v.address || "";
    const id = addr || v.coords?.join(",") || v.name;
    const variant = g.variants.get(id);
    if (!variant) g.variants.set(id, { visit: v, count: 1 });
    else {
      variant.count++;
      if (!variant.visit.coords && v.coords) variant.visit = v;
    }
    g.search +=
      " " + [v.street, v.address, v.business, v.coords?.join(" ")].join(" ");
    groups.set(key, g);
  }
  return Array.from(groups.values());
}

export const pointsFor = (groups: Group[]): Stop[] =>
  groups.flatMap((g) =>
    Array.from(g.variants.values(), ({ visit: v }) => ({
      coords: v.coords,
      street: v.street,
      address: v.address,
      name: v.via ? v.name : v.business,
      via: v.via,
    })),
  );
