"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const statuses = ["New", "In progress", "Follow-up", "Confirmed", "Closed"] as const;

export async function signOutAdmin() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin");
}

export async function updateInquiryStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(id) || !statuses.includes(status as (typeof statuses)[number])) redirect("/admin/inquiries");
  const supabase = await createClient();
  if (!supabase) redirect(`/admin/inquiries/${id}?error=database`);
  const { error } = await supabase.from("trip_inquiries").update({ status }).eq("id", id);
  if (error) redirect(`/admin/inquiries/${id}?error=save`);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/inquiries");
  redirect(`/admin/inquiries/${id}?updated=1`);
}
