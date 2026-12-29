import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { Button, Field, PageHero, TextAreaField } from "@/components/ui";
import { submitContactMessage } from "@/app/actions";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the YourTripDost travel planning team." };
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const errorMessage = error === "database" ? "The contact form is not connected yet. Please try again later." : error === "details" ? "Please check your details and message, then try again." : error === "save" ? "We couldn’t save your message just now. Please try again shortly." : "";
  return <PageFrame><PageHero eyebrow="We’re here to help" title="Let’s talk about your next trip." description="Have a question or an idea you would like to explore? Send the team a note." video="/videos/contact.mp4" /><section className="contact-layout section-wrap"><div><p className="eyebrow">Contact the team</p><h2>Start with what’s on your mind.</h2><p>We’ll follow up using the contact details you share. Verified direct contact details will be added here when available.</p><div className="contact-pending"><b>Direct contact details</b><span>Email and phone pending verification</span><span>WhatsApp contact pending verification</span></div><Button href="/plan-your-trip" kind="outline">Plan a trip instead <Icon name="arrow-up-right" /></Button></div><form className="contact-form" action={submitContactMessage}><h2>Send us a message</h2>{errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}<div className="form-grid"><Field label="Your name" name="name" required /><Field label="Email address" name="email" type="email" required /><Field label="Phone number" name="phone" type="tel" /><TextAreaField label="How can we help?" name="message" required placeholder="Tell us a little about your question" /></div><button className="button button-forest" type="submit">Send message <Icon name="arrow-up-right" /></button><p className="form-disclaimer">Your message is securely sent to the YourTripDost team.</p></form></section></PageFrame>;
}
