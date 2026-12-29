"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    const maybeClient = createClient();
    if (!maybeClient) { setError("The account setup link cannot be completed because authentication is not configured."); return; }
    const client = maybeClient!;
    let active = true;
    const goToPasswordSetup = () => { if (active) router.replace("/admin/set-password"); };
    const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
      if (session && ["SIGNED_IN", "INITIAL_SESSION", "PASSWORD_RECOVERY"].includes(event)) goToPasswordSetup();
    });

    async function finishAuth() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const tokenHash = params.get("token_hash");
      const type = params.get("type");
      if (code) {
        const { error: exchangeError } = await client.auth.exchangeCodeForSession(code);
        if (exchangeError) { if (active) setError("This setup link is invalid or has expired. Ask the team to send a fresh invitation."); return; }
      } else if (tokenHash && ["invite", "recovery", "email", "signup"].includes(type || "")) {
        const { error: verifyError } = await client.auth.verifyOtp({ token_hash: tokenHash, type: type as "invite" | "recovery" | "email" | "signup" });
        if (verifyError) { if (active) setError("This setup link is invalid or has expired. Ask the team to send a fresh invitation."); return; }
      }
      const { data: { session } } = await client.auth.getSession();
      if (session) goToPasswordSetup();
      else if (active) setError("We couldn’t finish signing you in. Open the invitation link again or ask for a new one.");
    }
    void finishAuth();
    return () => { active = false; subscription.unsubscribe(); };
  }, [router]);

  return <main className="admin-login-page"><section className="admin-login-card"><p className="eyebrow">YourTripDost team</p><h1>Finishing sign in</h1>{error ? <p className="form-error" role="alert">{error}</p> : <p>Checking your invitation and preparing your account…</p>}</section></main>;
}
