import { Icon } from "@/components/icon";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Destination, Itinerary } from "@/lib/content";

export function DestinationCard({ item }: { item: Destination }) {
  return <Link className="destination-card" href={`/destinations/${item.slug}`}><div className="destination-image"><Image unoptimized src={item.image} alt={`${item.name}, ${item.state}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span className="card-arrow"><Icon name="arrow-up-right" /></span></div><div className="destination-meta"><PillText>{item.style}</PillText><span>{item.days}</span></div><h3>{item.name}</h3><p>{item.description}</p></Link>;
}
export function ItineraryCard({ item }: { item: Itinerary }) {
  return <Link className="itinerary-card" href={`/itineraries/${item.slug}`}><div className="itinerary-image"><Image unoptimized src={item.image} alt={item.region} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 50vw, 33vw" /><span className="card-arrow"><Icon name="arrow-up-right" /></span><span className="image-pill">{item.days}</span></div><div className="itinerary-body"><span className="kicker">{item.style} journey</span><h3>{item.title}</h3><p>{item.region}</p><span className="card-link">See the route <Icon name="arrow-up-right" /></span></div></Link>;
}
function PillText({ children }: { children: ReactNode }) { return <span className="pill-text">{children}</span>; }
