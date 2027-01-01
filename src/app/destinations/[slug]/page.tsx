import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/page-frame";
import { Button, SectionTitle } from "@/components/ui";
import { ItineraryCard } from "@/components/content-cards";
import { destinations, destinationBySlug, itineraries } from "@/lib/content";
import { tripSourceHref } from "@/lib/trip-source";

export function generateStaticParams() { return destinations.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = destinationBySlug(slug); return { title: item ? `${item.name}, ${item.state}` : "Destination", description: item?.description }; }
export default async function DestinationDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = destinationBySlug(slug); if (!item) notFound();
  const related = itineraries.filter((route) => route.region.toLowerCase().includes(item.name.toLowerCase()) || route.style === item.style).slice(0, 3);
  return <PageFrame><section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(19,25,21,.68),rgba(19,25,21,.05)),url('${item.image}')` }}><div><p className="eyebrow">{item.state} · {item.style}</p><h1>{item.name}</h1><p>{item.description}</p><Button href={tripSourceHref("destination", item.slug)} kind="ivory">Plan a trip here <Icon name="arrow-up-right" /></Button></div></section><section className="detail-copy section-wrap"><p className="eyebrow">A place to find your pace</p><h2>Make {item.name} your own.</h2><p>{item.description} Tell us what you would like to experience and we’ll help shape the days around you.</p><div className="detail-facts"><span><b>Suggested time</b>{item.days}</span><span><b>Travel style</b>{item.style}</span><span><b>Region</b>{item.region}</span></div></section><section className="section-wrap related-section"><SectionTitle title="Start with a route" description="These sample journeys can be tailored to your interests." href="/itineraries" linkLabel="All itineraries" /><div className="itinerary-grid">{related.map((route) => <ItineraryCard key={route.slug} item={route} />)}</div></section></PageFrame>;
}
