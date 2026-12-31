"use client";

import Image from "next/image";
import { Icon } from "@/components/icon";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [["Destinations", "/destinations"], ["Itineraries", "/itineraries"], ["How It Works", "/how-it-works"], ["About", "/about"], ["Contact", "/contact"]];

export function SiteHeader({ overlay = true }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const brandImage = overlay && !scrolled ? "/brand-logo-white.png" : "/brand-logo.png";

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 32);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  return <header className="site-header" data-overlay={overlay} data-scrolled={scrolled}>
    <Link className="brand" href="/" aria-label="YourTripDost home"><span className="brand-mark" aria-hidden="true"><Image src={brandImage} width={54} height={54} alt="" /></span><span className="brand-copy"><b>YourTripDost</b><small>Empowered by Path Explorer</small></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="button button-ivory header-cta" href="/plan-your-trip">Plan Your Trip <span aria-hidden="true"><Icon name="arrow-up-right" /></span></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    {open && <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">{links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href}>{label}<span><Icon name="arrow-up-right" /></span></Link>)}<Link className="button button-forest" onClick={() => setOpen(false)} href="/plan-your-trip">Plan Your Trip</Link></nav>}
  </header>;
}
