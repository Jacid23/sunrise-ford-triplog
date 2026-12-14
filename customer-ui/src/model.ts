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
  kind?: "place";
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
  street: string;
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
export type Stop = {
  coords?: Coords | null;
  name?: string;
  street?: string;
  address?: string;
  via?: string | null;
};
export type Target = {
  id?: string;
  points?: Stop[];
  day?: string;
};
export type Host = {
  section: "locations" | "customers" | "places";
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
export const placeCategories = {
  home: "Home",
  hotel: "Hotel",
  place: "Other place",
  work: "Workplace",
  supplies: "Supplies",
  food: "Food",
  gas: "Gas",
};
export const blank = (place = false): Customer => ({
  ...(place ? { kind: "place" as const } : {}),
  id: "",
  name: "",
  color: place ? "#547fdb" : "#159d91",
  contact: "",
  notes: "",
  timelineCategory: place ? "place" : "work",
  timelineContext: place ? "personal" : "work",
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
  !dirty || window.confirm("Discard your unsaved changes?");
