import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin-nav";
import { updateInquiryStatus } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { tripSourceLabel } from "@/lib/trip-source";

export const metadata: Metadata = { title: "Inquiry detail", robots: { index: false, follow: false } };

export default async function InquiryDetailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ updated?: string; error?: string }> }) {
  const { id } = await params;
  const search = await searchParams;
  if (!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(id)) notFound();
  const supabase = await createClient();
  const { data: inquiry, error } = supabase ? await supabase.from("trip_inquiries").select("*").eq("id", id).maybeSingle() : { data: null, error: null };
  if (!inquiry && supabase && !error) notFound();
  const destination = inquiry ? [inquiry.destination, inquiry.city, inquiry.state].filter(Boolean).join(", ") : "";

  return <div className="admin-shell"><AdminNav active="Inquiries" /><main className="admin-main"><Link className="text-link" href="/admin/inquiries"><Icon name="arrow-left" /> All inquiries</Link>
    {!inquiry ? <><header className="admin-topbar"><div><span className="eyebrow">Inquiry</span><h1>Inquiry details</h1></div></header><div className="admin-preview-note">{error ? "The inquiry could not be loaded. Check the database connection and table setup." : "Connect the database to load inquiry details."}</div></> : <>
      <header className="admin-topbar"><div><span className="eyebrow">Received {new Date(inquiry.created_at).toLocaleString()}</span><h1>{inquiry.name}</h1></div><span className={`status-chip status-${inquiry.status.toLowerCase().replaceAll(" ", "-")}`}>{inquiry.status}</span></header>
      {search.updated === "1" && <p className="form-success" role="status">Inquiry status updated.</p>}
      {search.error && <p className="form-error" role="alert">The status update could not be saved. Please try again.</p>}
      <div className="detail-admin-grid"><section className="admin-table-panel"><h2>Trip details</h2><dl className="inquiry-details">
        {[ ["Destination", destination || "Not specified"], ["Started from", tripSourceLabel(inquiry.source_kind, inquiry.source_title) || "Direct inquiry"], ["Travel dates", inquiry.travel_dates || "Not provided"], ["Duration", inquiry.duration], ["Travellers", String(inquiry.travellers)], ["Travel style", inquiry.travel_style || "Not specified"], ["Starting from", inquiry.origin || "Not provided"], ["Budget", inquiry.budget || "Not provided"], ["Accommodation", inquiry.accommodation || "Not specified"], ["Trip type", inquiry.trip_type || "Not specified"], ["Special requirements", inquiry.requirements || "None provided"], ["Email", inquiry.email], ["Phone", inquiry.phone], ["Preferred follow-up", inquiry.followup_preference], ["WhatsApp consent", inquiry.whatsapp_consent ? "Yes" : "No"] ].map(([label, value]) => <div className="inquiry-detail-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl></section><form className="admin-table-panel" action={updateInquiryStatus}><h2>Follow-up</h2><input type="hidden" name="id" value={inquiry.id} /><label className="field"><span>Status</span><select name="status" defaultValue={inquiry.status}>{["New", "In progress", "Follow-up", "Confirmed", "Closed"].map((status) => <option key={status}>{status}</option>)}</select></label><button className="button button-forest" type="submit">Save status</button><div className="admin-contact-actions"><a href={`mailto:${inquiry.email}`}>Email customer</a><a href={`https://wa.me/${inquiry.phone.replace(/\D/g, "")}`}>WhatsApp customer</a></div></form></div>
    </>}
  </main></div>;
}
