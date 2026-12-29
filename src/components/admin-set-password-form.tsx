"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";
import { createClient } from "@/lib/supabase/client";

export function AdminSetPasswordForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function setPassword(formData: FormData) {
    setError("");
    const password = String(formData.get("password") || "");
    const confirmation = String(formData.get("confirmation") || "");
    if (password.length < 10) { setError("Choose a password with at least 10 characters."); return; }
    if (password !== confirmation) { setError("The passwords don’t match."); return; }
    const supabase = createClient();
    if (!supabase) { setError("Supabase authentication is not configured."); return; }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) { setError("We couldn’t set your password. Please try again."); setLoading(false); return; }
    router.replace("/admin/dashboard");
    router.refresh();
  }

  return <form className="admin-login-card" action={setPassword}><p className="eyebrow">YourTripDost team</p><h1>Set your password</h1><p>Choose a password to finish setting up your admin account.</p><label className="field"><span>Password</span><input name="password" type="password" required minLength={10} autoComplete="new-password" /></label><label className="field"><span>Confirm password</span><input name="confirmation" type="password" required minLength={10} autoComplete="new-password" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-forest" disabled={loading}>{loading ? "Saving…" : <>Save password <Icon name="arrow-up-right" /></>}</button></form>;
}
