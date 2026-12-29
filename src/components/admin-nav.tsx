import { Icon } from "@/components/icon";
import Link from "next/link";

const nav = [["Dashboard", "/admin/dashboard"], ["Inquiries", "/admin/inquiries"], ["Messages", "/admin/messages"], ["Content", "/admin/content"], ["Settings", "/admin/settings"]];
export function AdminNav({ active }: { active: string }) { return <aside className="admin-sidebar"><Link className="admin-brand" href="/admin/dashboard">YourTripDost<small>TEAM WORKSPACE</small></Link><nav aria-label="Admin navigation">{nav.map(([label, href]) => <Link className={active === label ? "active" : ""} key={label} href={href}><span><Icon name={label === "Dashboard" ? "dashboard" : label === "Content" ? "file-text" : label === "Settings" ? "settings" : "mail"} /></span>{label}</Link>)}</nav><Link className="admin-back" href="/"><Icon name="arrow-left" /> View public site</Link></aside>; }
