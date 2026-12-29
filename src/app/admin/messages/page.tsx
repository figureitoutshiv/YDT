import type { Metadata } from "next";
import { AdminNav } from "@/components/admin-nav";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Contact messages", robots: { index: false, follow: false } };

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data: messages, error } = supabase ? await supabase.from("contact_messages").select("id,name,email,phone,message,created_at").order("created_at", { ascending: false }).limit(100) : { data: null, error: null };
  return <div className="admin-shell"><AdminNav active="Messages" /><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">Operations</span><h1>Contact messages</h1></div><span className="admin-user">{messages?.length ?? 0} latest</span></header>
    {(error || !supabase) && <div className="admin-preview-note">Database is not connected or the contact messages table is not set up yet.</div>}
    <section className="admin-table-panel"><div className="panel-heading"><h2>Recent messages</h2></div>{messages?.length ? <div className="message-list">{messages.map((message) => <article className="message-card" key={message.id}><header><div><h3>{message.name}</h3><a href={`mailto:${message.email}`}>{message.email}</a>{message.phone && <span>{message.phone}</span>}</div><time dateTime={message.created_at}>{new Date(message.created_at).toLocaleString()}</time></header><p>{message.message}</p></article>)}</div> : <p className="empty-state">{error || !supabase ? "Connect the database to load contact messages." : "No contact messages yet."}</p>}</section>
  </main></div>;
}
