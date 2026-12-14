export type Coords = [number, number];
export type Pin = { latitude: number; longitude: number; radiusMeters: number };
export type Profile = {
  name: string;
  address: string;
  category: string;
  phone: string;
  website: string;
  currentHours: string;
  mapsUrl: string;
};
export type Customer = {
  id: string;
  name: string;
  contact: string;
  notes: string;
  color: string;
  timelineCategory: string;
  timelineContext: string;
  timelineAliases: string[];
  timelineLocations: Pin[];
  businessProfiles: Profile[];
};
export type Visit = {
  business: string;
  day: string;
  time: string;
  name: string;
  address: string;
  customer: string | null;
  coords: Coords | null;
  side: "start" | "end";
  via: string | null;
  seconds: number | null;
};
export type Snapshot = {
  revision: number;
  customers: Customer[];
  visits: Visit[];
};
export type Target = {
  id?: string;
  coords?: Coords;
  name?: string;
  address?: string;
  day?: string;
};
export type Host = {
  section: "locations" | "customers";
  target?: Target;
  timeZone: string;
  command: (args: object) => Promise<Snapshot>;
  navigate: (section: string, target?: Target) => void;
};
export const categories = {
  work: "Work",
  supplies: "Supplies",
  hotel: "Hotel",
  food: "Food",
  gas: "Gas",
  place: "Other place",
};
export const blank = (): Customer => ({
  id: "",
  name: "",
  color: "#159d91",
  contact: "",
  notes: "",
  timelineCategory: "work",
  timelineContext: "work",
  timelineAliases: [],
  timelineLocations: [],
  businessProfiles: [],
});
export function duration(s: number) {
  const minutes = Math.round(s / 60);
  return minutes >= 60
    ? Math.floor(minutes / 60) + "h " + (minutes % 60) + "m"
    : minutes + "m";
}
export const maps = (q: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
export const matches = (query: string, ...items: string[]) =>
  items.join(" ").toLowerCase().includes(query.trim().toLowerCase());
export const leave = (dirty: boolean) =>
  !dirty || window.confirm("Discard your unsaved customer changes?");
