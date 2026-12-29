import { LocationFilters } from "@/components/location-filters";
import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { PageHero } from "@/components/ui";
import { DestinationCard } from "@/components/content-cards";
import { destinations } from "@/lib/content";

export const metadata: Metadata = { title: "Explore destinations", description: "Find an Indian destination that fits your travel style." };
type Search = Promise<{ state?: string; city?: string; style?: string }>;
export default async function DestinationsPage({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filtered = destinations.filter((item) => (!search.state || item.state === search.state) && (!search.city || item.name === search.city) && (!search.style || item.style === search.style));
  return <PageFrame><PageHero eyebrow="Places with a story" title="Find your somewhere." description="From mountain air to the quiet of the backwaters, find a place that fits the way you like to travel." image={destinations[0].image} video="/videos/destinations.mp4" />
    <section className="section-wrap results-section"><form className="destination-filter" action="/destinations"><LocationFilters key={`${search.state || ""}:${search.city || ""}`} initialState={search.state} initialCity={search.city} statePlaceholder="All states" /><label><span>Travel style</span><select name="style" defaultValue={search.style || ""}><option value="">Any style</option>{["Adventure", "Leisure", "Heritage"].map((s) => <option key={s}>{s}</option>)}</select></label><button className="button button-forest">Discover <Icon name="arrow-up-right" /></button></form><div className="results-count">{filtered.length} destinations to explore</div><div className="destination-grid">{filtered.map((item) => <DestinationCard item={item} key={item.slug} />)}</div>{!filtered.length && <p className="empty-state">No destinations match those filters yet. Try another combination.</p>}</section>
  </PageFrame>;
}
