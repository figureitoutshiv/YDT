"use server";

import { redirect } from "next/navigation";

// Phase 2 preview: form UI is ready; Phase 3 will persist inquiries to Supabase.
export async function submitTripInquiry(formData: FormData) { void formData; redirect("/thank-you"); }
export async function submitContactMessage(formData: FormData) { void formData; redirect("/thank-you?from=contact"); }
