import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function PageFrame({ children, admin = false, hero = true }: { children: ReactNode; admin?: boolean; hero?: boolean }) {
  return <><SiteHeader overlay={hero} />{!hero && <div className="site-header-spacer" aria-hidden="true" />}{children}<SiteFooter />{admin && <span className="admin-preview-note">Preview data · Supabase not connected</span>}</>;
}
