import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = { title: "Team sign in", robots: { index: false, follow: false } };
export default function AdminLoginPage() { return <main className="admin-login-page"><Link className="admin-home-link" href="/"><Icon name="arrow-left" /> YourTripDost</Link><AdminLoginForm /></main>; }
