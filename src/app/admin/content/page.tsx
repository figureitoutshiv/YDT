import type { Metadata } from "next";
import { AdminNav } from "@/components/admin-nav";

export const metadata: Metadata = { title: "Content manager", robots: { index: false, follow: false } };
export default function AdminContentPage() { return <div className="admin-shell"><AdminNav active="Content" /><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">Workspace</span><h1>Content manager</h1></div></header><div className="admin-preview-note">Trip inquiries and contact messages use Supabase. Published destination, itinerary, and FAQ content remains code-managed.</div><section className="admin-table-panel"><div className="faq-tabs"><button className="selected">Destinations</button><button>Itineraries</button><button>FAQs</button></div><div className="empty-state">The content editor is not part of this database setup yet.</div></section></main></div>; }
