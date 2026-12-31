import Image from "next/image";
import { Icon } from "@/components/icon";
import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer" id="contact"><div className="footer-grid">
    <div><Link className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true"><Image src="/brand-logo.png" width={48} height={64} alt="" /></span><span className="brand-copy"><b>YourTripDost</b><small>Empowered by Path Explorer Pvt Ltd</small></span></Link><p className="footer-note">Thoughtfully planned journeys, built around you.</p></div>
    <div><h3>Quick links</h3><Link href="/itineraries">Itineraries</Link><Link href="/how-it-works">How It Works</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
    <div><h3>Destinations</h3><Link href="/destinations/udaipur">Udaipur</Link><Link href="/destinations/manali">Manali</Link><Link href="/destinations/alleppey">Alleppey</Link></div>
    <div><h3>Start planning</h3><Link href="/plan-your-trip">Plan Your Trip <Icon name="arrow-up-right" /></Link><Link href="/faq">Frequently asked questions</Link><a href="tel:8929401004">8929401004</a><a href="mailto:info@pathexplorer.in">info@pathexplorer.in</a></div>
  </div><div className="footer-bottom"><span>© Path Explorer Pvt Ltd. All rights reserved.</span><Link href="/admin">Team sign in</Link></div></footer>;
}
