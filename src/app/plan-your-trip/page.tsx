import type { Metadata } from "next";
import { Suspense } from "react";
import { PageFrame } from "@/components/page-frame";
import { TripInquiryForm } from "@/components/trip-inquiry-form";

export const metadata: Metadata = { title: "Plan your trip", description: "Share what you have in mind and start planning a custom journey." };
export default function PlanTripPage() { return <PageFrame hero={false}><section className="form-page">
  <video className="form-background-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=85" aria-hidden="true" tabIndex={-1}><source src="/videos/home-hero.mp4" type="video/mp4" /></video><div className="form-video-shade" />
  <div className="form-layout">
    <div className="form-heading"><p className="eyebrow">A few details to get us started</p><h1>Let’s plan your trip.</h1><p>Tell us what you have in mind. The more we know, the more personal your first conversation can be.</p></div>
    <div className="form-card-wrap"><Suspense fallback={<div className="loading-card">Preparing your trip form…</div>}><TripInquiryForm /></Suspense></div>
    <p className="form-disclaimer">Sending this form is an inquiry only. It does not confirm a booking or payment.</p>
  </div>
</section></PageFrame>; }
