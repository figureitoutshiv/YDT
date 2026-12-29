import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { PageHero } from "@/components/ui";
import { ItineraryCard } from "@/components/content-cards";
import { itineraries } from "@/lib/content";

export const metadata: Metadata = { title: "Sample itineraries", description: "Explore sample travel routes and make one your own." };
export default async function ItinerariesPage({ searchParams }: { searchParams: Promise<{ style?: string; days?: string }> }) {
  const search = await searchParams; const filtered = itineraries.filter((item) => (!search.style || item.style === search.style));
  return <PageFrame><PageHero eyebrow="Routes to spark an idea" title="Explore sample itineraries." description="A good place to begin. Every route can be reshaped around your interests, dates and pace." image={itineraries[0].image} video="/videos/itineraries.mp4" /><section className="section-wrap results-section"><form className="destination-filter itinerary-filter" action="/itineraries"><label><span>Travel style</span><select name="style" defaultValue={search.style || ""}><option value="">All styles</option>{["Adventure", "Leisure", "Heritage"].map((s) => <option key={s}>{s}</option>)}</select></label><label><span>Trip length</span><select name="days" defaultValue=""><option value="">Any duration</option><option>1–3 days</option><option>4–7 days</option><option>8–14 days</option></select></label><button className="button button-forest">Find a route <Icon name="arrow-up-right" /></button></form><div className="results-count">{filtered.length} sample journeys</div><div className="itinerary-grid">{filtered.map((item) => <ItineraryCard key={item.slug} item={item} />)}</div>{!filtered.length && <p className="empty-state">No sample journeys match this travel style.</p>}</section></PageFrame>;
}
