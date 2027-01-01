import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/admin-nav";
import { createClient } from "@/lib/supabase/server";
import { tripSourceLabel } from "@/lib/trip-source";

export const metadata: Metadata = { title: "Inquiries", robots: { index: false, follow: false } };
const statuses = ["New", "In progress", "Follow-up", "Confirmed", "Closed"];

export default async function InquiriesPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const search = await searchParams;
  const supabase = await createClient();
  const { data, error } = supabase ? await supabase.from("trip_inquiries").select("id,name,state,city,destination,source_kind,source_title,travel_dates,duration,status,created_at").order("created_at", { ascending: false }).limit(200) : { data: null, error: null };
  const needle = search.q?.trim().toLocaleLowerCase() || "";
  const result = (data || []).filter((row) => (!needle || `${row.name} ${row.state} ${row.city || ""} ${row.destination || ""} ${row.source_title || ""}`.toLocaleLowerCase().includes(needle)) && (!search.status || row.status === search.status));

  return <div className="admin-shell"><AdminNav active="Inquiries" /><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">Operations</span><h1>Inquiries</h1></div><span className="admin-user">{data ? `${data.length} latest` : "Trip inquiries"}</span></header>
    {(error || !supabase) && <div className="admin-preview-note">Database is not connected or the inquiry table is not set up yet.</div>}
    <form className="admin-filters"><input aria-label="Search inquiries" name="q" placeholder="Search name, destination or itinerary" defaultValue={search.q} /><select name="status" defaultValue={search.status || ""}><option value="">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><button className="button button-forest">Filter</button></form>
    <section className="admin-table-panel"><div className="panel-heading"><h2>{result.length} inquiries</h2></div>{result.length ? <div className="table-scroll"><table><thead><tr><th>Name</th><th>Destination</th><th>Travel dates</th><th>Status</th><th>Received</th><th /></tr></thead><tbody>{result.map((row) => { const destination = [row.destination, row.city, row.state].filter(Boolean).join(", ") || "Not specified"; return <tr key={row.id}><td>{row.name}</td><td>{destination}{tripSourceLabel(row.source_kind, row.source_title) && <><br /><small>Started from {tripSourceLabel(row.source_kind, row.source_title)}</small></>}</td><td>{row.travel_dates || row.duration}</td><td><span className={`status-chip status-${row.status.toLowerCase().replaceAll(" ", "-")}`}>{row.status}</span></td><td>{new Date(row.created_at).toLocaleDateString()}</td><td><Link href={`/admin/inquiries/${row.id}`}>Details <Icon name="arrow-up-right" /></Link></td></tr>; })}</tbody></table></div> : <p className="empty-state">{error || !supabase ? "Connect the database to load trip inquiries." : "No inquiries match your search."}</p>}</section>
  </main></div>;
}
