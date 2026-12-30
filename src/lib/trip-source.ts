import { destinationBySlug, itineraryBySlug } from "./content";

export const tripCities: Record<string, string[]> = {
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
  "Himachal Pradesh": ["Manali", "Shimla", "Tirthan Valley"],
  Kerala: ["Alleppey", "Munnar", "Kochi"],
  Ladakh: ["Leh", "Nubra Valley", "Pangong"],
  Kashmir: ["Srinagar", "Pahalgam", "Gulmarg"],
};
export const tripStates = [...Object.keys(tripCities), "Not sure yet"];
export const tripStyles = ["Adventure", "Leisure", "Pilgrimage", "Family", "Honeymoon", "Heritage"];

export type TripSource = {
  kind: "destination" | "itinerary";
  slug: string;
  title: string;
  defaults: { state?: string; city?: string; destination?: string; style?: string };
};

// Both the browser and server resolve slugs from the same catalog.
export function resolveTripSource(kind: string, slug: string): TripSource | null {
  if (kind === "destination") {
    const item = destinationBySlug(slug);
    if (!item) return null;
    const state = tripStates.includes(item.state) ? item.state : "Not sure yet";
    const city = tripCities[state]?.includes(item.name) ? item.name : "";
    return {
      kind, slug: item.slug, title: item.name,
      defaults: { state, city, destination: city ? "" : item.name, style: tripStyles.includes(item.style) ? item.style : "" },
    };
  }
  if (kind === "itinerary") {
    const item = itineraryBySlug(slug);
    if (!item) return null;
    // Preselect a state only when every stop is an exact match in one state.
    // Never guess a city for a multi-stop itinerary.
    const stops = item.stops.map((stop) => stop.split("·")[0].trim());
    const state = Object.entries(tripCities).find(([, cities]) =>
      stops.length > 0 && stops.every((stop) => cities.includes(stop))
    )?.[0] || "";
    return {
      kind, slug: item.slug, title: item.title,
      defaults: { state, style: tripStyles.includes(item.style) ? item.style : "" },
    };
  }
  return null;
}

export function tripSourceFromQuery(params: Pick<URLSearchParams, "getAll">): TripSource | null {
  const destinations = params.getAll("destination");
  const itineraries = params.getAll("itinerary");
  if (destinations.length + itineraries.length !== 1) return null;
  return destinations.length ? resolveTripSource("destination", destinations[0]) : resolveTripSource("itinerary", itineraries[0]);
}

export function tripSourceHref(kind: TripSource["kind"], slug: string) {
  return `/plan-your-trip?${kind}=${encodeURIComponent(slug)}`;
}

export function tripSourceColumns(source: TripSource | null) {
  return source ? { source_kind: source.kind, source_slug: source.slug, source_title: source.title } : {};
}

export function tripSourceLabel(kind: string | null | undefined, title: string | null | undefined) {
  if (!title || (kind !== "destination" && kind !== "itinerary")) return "";
  return `${kind === "destination" ? "Destination" : "Itinerary"}: ${title}`;
}
