import type { Metadata } from "next";
import { AdminNav } from "@/components/admin-nav";

export const metadata: Metadata = { title: "Content manager", robots: { index: false, follow: false } };
export default function AdminContentPage() {
  return <div className="admin-shell"><AdminNav active="Content" /><main className="admin-main">
    <header className="admin-topbar"><div><span className="eyebrow">Workspace</span><h1>Content manager</h1></div></header>
    <div className="admin-preview-note">Trip inquiries and contact messages are stored in Supabase. Published destination, itinerary, and FAQ content is managed in the site code.</div>
    <section className="admin-table-panel">
      <div className="faq-tabs" aria-label="Code-managed content"><span className="selected">Destinations</span><span>Itineraries</span><span>FAQs</span></div>
      <div className="empty-state">To update these pages, edit their source content and deploy the site.</div>
    </section>
  </main></div>;
}
