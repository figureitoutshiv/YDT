import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { PageHero, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "How it works", description: "A personal, collaborative way to plan your next journey." };
const steps = [["01", "Tell us what you love", "Share your destinations, dates, travel style, budget and the small details that matter to you."], ["02", "We shape a route", "Our team reviews your preferences and puts together a thoughtful starting proposal."], ["03", "Make it yours", "We talk through the details, make adjustments together and help you prepare for the trip."]];
export default function HowItWorksPage() { return <PageFrame><PageHero eyebrow="Simple, personal, collaborative" title="Your trip starts with a conversation." description="A clear way to go from ‘somewhere in mind’ to a route that feels right for you." image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2200&q=85" video="/videos/how-it-works.mp4" /><section className="section-wrap steps-section"><SectionTitle eyebrow="How we plan together" title="Three steps, plenty of room to make it yours." />{steps.map(([number, title, body]) => <article className="process-step" key={number}><span>{number}</span><div><h2>{title}</h2><p>{body}</p></div><span aria-hidden="true"><Icon name="arrow-up-right" /></span></article>)}<div className="process-cta"><h2>Ready to start with an idea?</h2><Link className="button button-forest" href="/plan-your-trip">Plan Your Trip <Icon name="arrow-up-right" /></Link></div></section></PageFrame>; }
