import { LocationFilters } from "@/components/location-filters";
import { Icon } from "@/components/icon";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DestinationCard, ItineraryCard } from "@/components/content-cards";
import { destinations, itineraries } from "@/lib/content";

export default function Home() {
  return <main>
    <section className="home-hero"><Image unoptimized className="hero-photo" src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=85" alt="Himalayan mountains in warm evening light" fill priority sizes="100vw" /><div className="hero-shade" /><SiteHeader />
      <div className="home-hero-copy"><p className="eyebrow">Journeys shaped around you</p><h1>Your Trip,<br />Your Way.</h1><p>Thoughtfully planned journeys, built around you.</p></div><div className="photo-location"><Icon name="map-pin" /> Key Monastery, Spiti Valley</div>
      <form className="trip-finder" action="/destinations">
        <label><span>Activity</span><select name="style" defaultValue=""><option value="">Any activity</option><option>Adventure</option><option>Leisure</option><option>Pilgrimage</option><option>Family</option><option>Honeymoon</option><option>Heritage</option></select></label>
        <LocationFilters stateLabel="Destination State" />
        <label><span>Duration</span><select name="duration" defaultValue=""><option value="">Any duration</option><option>1–3 days</option><option>4–7 days</option><option>8–14 days</option><option>15+ days</option></select></label>
        <button className="button button-ivory" type="submit">Explore Destinations <span><Icon name="arrow-up-right" /></span></button>
      </form>
    </section>
    <section className="trust-strip"><span><Icon name="map" /> Custom Itineraries</span><i /><span><Icon name="compass" /> Local Travel Expertise</span><i /><span><Icon name="headphones" /> Personal Travel Support</span></section>
    <section className="approach section-wrap" id="about"><div className="approach-copy"><p className="eyebrow">A thoughtful way to travel</p><h2>Travel that<br />feels like you.</h2><p>Tell us what you love and how you like to travel. Our local experts will shape a route around your interests, your budget and your pace.</p><Link className="button button-forest" href="/plan-your-trip">Plan a Trip <span><Icon name="arrow-up-right" /></span></Link></div><div className="experience-grid"><Link className="experience-tile tile-mountain" href="/destinations/manali"><span>Mountain trails</span></Link><Link className="experience-tile tile-heritage" href="/destinations/udaipur"><span>Living heritage</span></Link><Link className="experience-tile tile-lake" href="/destinations/alleppey"><span>Lakeside escapes</span></Link></div></section>
    <section className="section-wrap destinations-section" id="destinations"><div className="section-title"><div><p className="eyebrow">Find your somewhere</p><h2>Pick Your Place</h2></div><Link className="text-link" href="/destinations">Explore destinations <Icon name="arrow-up-right" /></Link></div><form className="destination-filter" action="/destinations"><LocationFilters /><label><span>Travel style</span><select name="style" defaultValue=""><option value="">Any style</option>{["Adventure", "Leisure", "Heritage"].map((s) => <option key={s}>{s}</option>)}</select></label><label><span>Budget</span><select name="budget" defaultValue=""><option value="">Any budget</option><option>Under ₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000+</option></select></label><label><span>Dates</span><input name="dates" placeholder="Select dates" /></label><button className="button button-forest">Discover <Icon name="arrow-up-right" /></button></form><div className="destination-grid">{destinations.slice(0, 3).map((item) => <DestinationCard key={item.slug} item={item} />)}</div></section>
    <section className="section-wrap itinerary-section" id="itineraries"><div className="section-title"><div><p className="eyebrow">A place to begin</p><h2>Sample itineraries</h2><p>Start with a route you like. We’ll tailor every stop to you.</p></div><Link className="text-link" href="/itineraries">View all itineraries <Icon name="arrow-up-right" /></Link></div><div className="itinerary-grid">{itineraries.slice(0, 3).map((item) => <ItineraryCard key={item.slug} item={item} />)}</div></section>
    <section className="stories-section"><div className="section-wrap"><div className="section-title"><div><p className="eyebrow">Notes from the road</p><h2>Traveller stories</h2></div></div><div className="story-grid"><article><p>“We asked for quiet mornings in Udaipur. Our favourite was a boat ride before the city woke up.”</p><span>Sample testimonial · Udaipur</span></article><article><p>“The kids wanted snow and my parents wanted easy walks. Everyone had a day they loved in Manali.”</p><span>Sample testimonial · Manali</span></article><article><p>“We took the longer route through the tea hills and still had time for a lazy afternoon on the backwaters.”</p><span>Sample testimonial · Kerala</span></article></div></div></section>
    <section className="inquiry-band" id="how-it-works"><div><p className="eyebrow">Your next journey starts here</p><h2>Let’s create a trip<br />that feels like yours.</h2></div><Link className="button button-ivory" href="/plan-your-trip">Plan Your Trip <span><Icon name="arrow-up-right" /></span></Link></section><SiteFooter />
  </main>;
}
