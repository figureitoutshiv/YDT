import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/page-frame";
import { Accordion, Button } from "@/components/ui";
import { itineraries, itineraryBySlug } from "@/lib/content";
import { tripSourceHref } from "@/lib/trip-source";

export function generateStaticParams() { return itineraries.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = itineraryBySlug(slug); return { title: item?.title || "Itinerary", description: item?.description }; }
export default async function ItineraryDetail({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = itineraryBySlug(slug); if (!item) notFound();
  return <PageFrame><section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(19,25,21,.68),rgba(19,25,21,.04)),url('${item.image}')` }}><div><p className="eyebrow">{item.style} · {item.days}</p><h1>{item.title}</h1><p>{item.region}</p><Button href={tripSourceHref("itinerary", item.slug)} kind="ivory">Make this itinerary yours <Icon name="arrow-up-right" /></Button></div></section><section className="section-wrap route-section"><div className="route-intro"><p className="eyebrow">A sample route</p><h2>Travel at your own pace.</h2><p>{item.description} This outline is a starting point, not a booking or fixed schedule.</p></div><Accordion items={item.stops.map((stop, index): [string, string] => [`Day ${index * 2 + 1}–${index * 2 + 2} · ${stop.split("·")[0].trim()}`, `${stop.split("·")[1]?.trim() || "Explore at your own pace"}. Share your interests and our team can tailor this part of the journey with you.`])} /><aside className="route-cta"><h2>Like the shape of this trip?</h2><p>Tell us what you would change and we’ll start from here.</p><Button href={tripSourceHref("itinerary", item.slug)}>Plan a trip like this <Icon name="arrow-up-right" /></Button></aside></section></PageFrame>;
}
