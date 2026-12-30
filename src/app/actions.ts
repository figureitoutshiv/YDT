"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { resolveTripSource, tripSourceColumns } from "@/lib/trip-source";

const tripInquirySchema = z.object({
  state: z.string().trim().min(1).max(100),
  city: z.string().trim().max(120),
  destination: z.string().trim().max(500),
  style: z.string().trim().max(80),
  origin: z.string().trim().max(120),
  dates: z.string().refine((value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value), "Invalid date"),
  flexible: z.string().max(10),
  duration: z.string().trim().min(1).max(40),
  travellers: z.coerce.number().int().min(1).max(100),
  budget: z.string().trim().max(80),
  accommodation: z.string().trim().max(80),
  tripType: z.string().trim().max(80),
  requirements: z.string().trim().max(5000),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(320),
  phone: z.string().trim().min(7).max(40),
  followup: z.string().max(20),
  whatsappConsent: z.boolean(),
});

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(320),
  phone: z.string().trim().max(40),
  message: z.string().trim().min(10).max(5000),
});

const value = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

export async function submitTripInquiry(formData: FormData): Promise<{ error?: string }> {
  const parsed = tripInquirySchema.safeParse({
    state: value(formData, "state"), city: value(formData, "city"), destination: value(formData, "destination"),
    style: value(formData, "style"), origin: value(formData, "origin"), dates: value(formData, "dates"),
    flexible: value(formData, "flexible"), duration: value(formData, "duration"), travellers: value(formData, "travellers"),
    budget: value(formData, "budget"), accommodation: value(formData, "accommodation"), tripType: value(formData, "tripType"),
    requirements: value(formData, "requirements"), name: value(formData, "name"), email: value(formData, "email"),
    phone: value(formData, "phone"), followup: value(formData, "followup") || "Email",
    whatsappConsent: formData.get("whatsappConsent") === "on",
  });
  if (!parsed.success) return { error: "Some details need attention. Please review the form and try again." };

  const sourceKind = value(formData, "sourceKind");
  const sourceSlug = value(formData, "sourceSlug");
  const source = resolveTripSource(sourceKind, sourceSlug);
  if ((sourceKind || sourceSlug) && !source) return { error: "The selected trip is no longer available. Please reopen the inquiry form." };

  const supabase = await createClient();
  if (!supabase) return { error: "The inquiry form is not connected yet. Please try again later." };

  const inquiry = parsed.data;
  const { error } = await supabase.from("trip_inquiries").insert({
    state: inquiry.state, city: inquiry.city || null, destination: inquiry.destination || null,
    ...tripSourceColumns(source),
    travel_style: inquiry.style || null, origin: inquiry.origin || null, travel_dates: inquiry.dates || null,
    dates_flexible: inquiry.flexible === "Yes", duration: inquiry.duration, travellers: inquiry.travellers,
    budget: inquiry.budget || null, accommodation: inquiry.accommodation || null, trip_type: inquiry.tripType || null,
    requirements: inquiry.requirements || null, name: inquiry.name, email: inquiry.email, phone: inquiry.phone,
    followup_preference: inquiry.followup, whatsapp_consent: inquiry.whatsappConsent,
  });
  if (error) return { error: "We couldn’t save your inquiry just now. Please try again shortly." };
  redirect("/thank-you");
}

export async function submitContactMessage(formData: FormData): Promise<void> {
  const parsed = contactSchema.safeParse({
    name: value(formData, "name"), email: value(formData, "email"),
    phone: value(formData, "phone"), message: value(formData, "message"),
  });
  if (!parsed.success) redirect("/contact?error=details");

  const supabase = await createClient();
  if (!supabase) redirect("/contact?error=database");
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone || null, message: parsed.data.message,
  });
  if (error) redirect("/contact?error=save");
  redirect("/thank-you?from=contact");
}
