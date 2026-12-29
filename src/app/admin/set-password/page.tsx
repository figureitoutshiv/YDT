import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { AdminSetPasswordForm } from "@/components/admin-set-password-form";

export const metadata: Metadata = { title: "Set admin password", robots: { index: false, follow: false } };

export default function AdminSetPasswordPage() {
  return <main className="admin-login-page"><Link className="admin-home-link" href="/"><Icon name="arrow-left" /> YourTripDost</Link><AdminSetPasswordForm /></main>;
}
