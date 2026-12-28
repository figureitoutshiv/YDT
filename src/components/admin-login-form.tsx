"use client";

import { Icon } from "@/components/icon";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AdminLoginForm() {
  const router = useRouter(); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function login(form: FormData) { setError(""); setLoading(true); const supabase = createClient(); if (!supabase) { setError("Supabase is not configured yet. This login will be active in the backend phase."); setLoading(false); return; } const { error: authError } = await supabase.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) }); if (authError) { setError("We couldn’t sign you in. Check your details and try again."); setLoading(false); return; } router.push("/admin/dashboard"); router.refresh(); }
  return <form className="admin-login-card" action={login}><p className="eyebrow">YourTripDost team</p><h1>Sign in</h1><p>Internal access for Path Explorer.</p><label className="field"><span>Email address</span><input name="email" type="email" required autoComplete="username" /></label><label className="field"><span>Password</span><input name="password" type="password" required autoComplete="current-password" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-forest" disabled={loading}>{loading ? "Signing in…" : <>Sign in <Icon name="arrow-up-right" /></>}</button><small>Admin access only. There is no public registration.</small></form>;
}
