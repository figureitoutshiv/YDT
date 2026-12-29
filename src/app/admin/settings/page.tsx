import type { Metadata } from "next";
import { AdminNav } from "@/components/admin-nav";

export const metadata: Metadata = { title: "Settings", robots: { index: false, follow: false } };
export default function AdminSettingsPage() {
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const projectRef = projectUrl ? new URL(projectUrl).hostname.split(".")[0] : null;
  const authUsersUrl = projectRef ? `https://supabase.com/dashboard/project/${projectRef}/auth/users` : null;

  return <div className="admin-shell"><AdminNav active="Settings" /><main className="admin-main">
    <header className="admin-topbar"><div><span className="eyebrow">Workspace</span><h1>Settings</h1></div></header>
    <section className="admin-table-panel">
      <div className="panel-heading"><div><h2>Admin users</h2><p>Admin sign-in uses Supabase Auth and access is controlled by the admin membership table.</p></div>
        {authUsersUrl && <a className="button button-forest" href={authUsersUrl} target="_blank" rel="noreferrer">Manage in Supabase</a>}
      </div>
      <div className="empty-state">Send invitations from Supabase Authentication, then add each invited account to <code>public.admin_users</code> to grant dashboard access.</div>
    </section>
    <section className="admin-table-panel settings-card"><h2>Notifications</h2><p className="empty-state">Email notifications for new inquiries are not configured yet.</p></section>
  </main></div>;
}
