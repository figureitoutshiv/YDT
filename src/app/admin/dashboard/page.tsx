import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/admin-nav";
import { signOutAdmin } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { tripSourceLabel } from "@/lib/trip-source";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };

const weekAgo = () => {
  const date = new Date();
  date.setDate(date.getDate() - 7);
  return date.toISOString();
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const authResult = supabase ? await supabase.auth.getUser() : null;
  const user = authResult?.data.user;
  const [total, newThisWeek, pending, confirmed, recent] = supabase && user ? await Promise.all([
    supabase.from("trip_inquiries").select("id", { count: "exact", head: true }),
    supabase.from("trip_inquiries").select("id", { count: "exact", head: true }).gte("created_at", weekAgo()),
    supabase.from("trip_inquiries").select("id", { count: "exact", head: true }).in("status", ["New", "In progress", "Follow-up"]),
    supabase.from("trip_inquiries").select("id", { count: "exact", head: true }).eq("status", "Confirmed"),
    supabase.from("trip_inquiries").select("id,name,state,city,destination,source_kind,source_title,travel_dates,duration,status,created_at").order("created_at", { ascending: false }).limit(6),
  ]) : [];
  const rows = recent?.data || [];
  const metrics = [["Total inquiries", total?.count ?? 0], ["New this week", newThisWeek?.count ?? 0], ["Pending follow-up", pending?.count ?? 0], ["Confirmed", confirmed?.count ?? 0]];
  const databaseError = [total, newThisWeek, pending, confirmed, recent].find((result) => result?.error)?.error;
  const authError = authResult?.error;
  const databaseUnavailable = !supabase || !user || Boolean(authError) || Boolean(databaseError);
  const databaseMessage = !supabase
    ? "Supabase URL or publishable key is missing from this deployment’s environment variables."
    : authError
      ? `Supabase could not verify this admin session: ${authError.message}`
      : !user
        ? "No Supabase admin session reached the dashboard server. Sign out and sign in again."
    : databaseError
      ? `Supabase query failed${databaseError.code ? ` (${databaseError.code})` : ""}: ${[databaseError.message, databaseError.details, databaseError.hint].filter(Boolean).join(" — ")}`
        : "";

  return <div className="admin-shell"><AdminNav active="Dashboard" /><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">Operations</span><h1>Dashboard</h1></div><div className="admin-user">Path Explorer team <form action={signOutAdmin}><button>Sign out</button></form></div></header>
    {databaseUnavailable && <div className="admin-preview-note">{databaseMessage}</div>}
    <div className="metric-grid">{metrics.map(([label, value]) => <article key={label}><span>{label}</span><b>{databaseUnavailable ? "—" : value}</b><small>Live inquiry data</small></article>)}</div>
    <section className="admin-table-panel"><div className="panel-heading"><div><span className="eyebrow">Latest activity</span><h2>Recent inquiries</h2></div><Link className="text-link" href="/admin/inquiries">View all <Icon name="arrow-up-right" /></Link></div>
      {rows.length ? <div className="table-scroll"><table><thead><tr><th>Name</th><th>Destination</th><th>Travel dates</th><th>Status</th><th /></tr></thead><tbody>{rows.map((row) => { const destination = [row.destination, row.city, row.state].filter(Boolean).join(", ") || "Not specified"; return <tr key={row.id}><td>{row.name}</td><td>{destination}{tripSourceLabel(row.source_kind, row.source_title) && <><br /><small>Started from {tripSourceLabel(row.source_kind, row.source_title)}</small></>}</td><td>{row.travel_dates || row.duration}</td><td><span className={`status-chip status-${row.status.toLowerCase().replaceAll(" ", "-")}`}>{row.status}</span></td><td><Link href={`/admin/inquiries/${row.id}`}>Open <Icon name="arrow-up-right" /></Link></td></tr>; })}</tbody></table></div> : <p className="empty-state">{databaseUnavailable ? "Connect the database to show recent trip inquiries." : "No trip inquiries yet."}</p>}
    </section>
  </main></div>;
}
