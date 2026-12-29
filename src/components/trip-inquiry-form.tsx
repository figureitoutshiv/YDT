"use client";

import { Icon } from "@/components/icon";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitTripInquiry } from "@/app/actions";
import { Stepper } from "@/components/ui";

const steps = ["Destination", "Trip details", "Preferences", "Your info"];
const schema = z.object({
  state: z.string().min(1, "Choose a state or select ‘Not sure yet’"), city: z.string().optional(), destination: z.string().optional(), style: z.string().optional(), origin: z.string().optional(),
  dates: z.string().optional(), flexible: z.string().optional(), duration: z.string().min(1, "Choose a duration"), travellers: z.string().min(1, "Enter the number of travellers"),
  budget: z.string().optional(), accommodation: z.string().optional(), tripType: z.string().optional(), requirements: z.string().optional(),
  name: z.string().trim().min(2, "Enter your name"), email: z.email("Enter a valid email address"), phone: z.string().trim().min(7, "Enter a phone number"), followup: z.string().optional(), whatsappConsent: z.boolean().optional(),
});
type TripValues = z.infer<typeof schema>;
const stepFields: FieldPath<TripValues>[][] = [["state", "city", "destination", "style"], ["duration", "travellers"], ["budget", "accommodation", "tripType"], ["name", "email", "phone"]];

export function TripInquiryForm() {
  const [step, setStep] = useState(1); const [submitError, setSubmitError] = useState(""); const params = useSearchParams();
  const { register, watch, setValue, trigger, handleSubmit, formState: { errors, isSubmitting } } = useForm<TripValues>({ resolver: zodResolver(schema), mode: "onTouched", shouldUnregister: false, defaultValues: { destination: "", city: "", state: "", style: "", flexible: "", duration: "", travellers: "", budget: "", accommodation: "", tripType: "", followup: "Email", whatsappConsent: false } });
  const selectedState = watch("state");
  async function nextStep() { if (await trigger(stepFields[step - 1])) setStep((value) => Math.min(value + 1, 4)); }
  async function onValid() { setSubmitError(""); const form = document.querySelector<HTMLFormElement>("#trip-inquiry-form"); if (form) { const result = await submitTripInquiry(new FormData(form)); if (result?.error) setSubmitError(result.error); } }
  const errorFor = (name: FieldPath<TripValues>) => errors[name]?.message;
  function Input({ label, name, type = "text", required = false, placeholder, min }: { label: string; name: FieldPath<TripValues>; type?: string; required?: boolean; placeholder?: string; min?: number }) { return <label className="field"><span>{label}{required && <i aria-hidden="true"> *</i>}</span><input {...register(name)} type={type} placeholder={placeholder} min={min} aria-invalid={Boolean(errorFor(name))} />{errorFor(name) && <small className="field-error">{String(errorFor(name))}</small>}</label>; }
  function Select({ label, name, options }: { label: string; name: FieldPath<TripValues>; options: string[] }) { return <label className="field"><span>{label}</span><select {...register(name, name === "state" ? { onChange: () => setValue("city", "") } : {})} defaultValue=""><option value="">Choose {label.toLowerCase()}</option>{options.map((option) => <option key={option}>{option}</option>)}</select>{errorFor(name) && <small className="field-error">{String(errorFor(name))}</small>}</label>; }
  return <div className="inquiry-panel"><Stepper current={step} labels={steps} /><form id="trip-inquiry-form" onSubmit={handleSubmit(onValid)}>
    <div className="form-step" hidden={step !== 1}><h2>Where would you like to go?</h2><p>Choose a place or tell us the kind of landscape you have in mind.</p><div className="form-grid"><Select label="Destination state" name="state" options={["Rajasthan", "Himachal Pradesh", "Kerala", "Ladakh", "Kashmir", "Not sure yet"]} /><label className="field"><span>City</span><select {...register("city")} disabled={!selectedState || selectedState === "Not sure yet"} defaultValue=""><option value="">{selectedState ? "Choose a city" : "Choose a state first"}</option>{(selectedState === "Rajasthan" ? ["Jaipur", "Udaipur", "Jodhpur"] : selectedState === "Himachal Pradesh" ? ["Manali", "Shimla", "Tirthan Valley"] : selectedState === "Kerala" ? ["Alleppey", "Munnar", "Kochi"] : selectedState === "Ladakh" ? ["Leh", "Nubra Valley", "Pangong"] : selectedState === "Kashmir" ? ["Srinagar", "Pahalgam", "Gulmarg"] : []).map((city) => <option key={city}>{city}</option>)}</select></label><Input label="Other place or region" name="destination" placeholder="Optional details" /><Select label="Travel style" name="style" options={["Adventure", "Leisure", "Pilgrimage", "Family", "Honeymoon", "Heritage"]} /><Input label="Starting from" name="origin" placeholder="City or airport (optional)" /></div></div>
    <div className="form-step" hidden={step !== 2}><h2>Tell us about your trip.</h2><p>Flexible plans are welcome. We can figure out the details together.</p><div className="form-grid"><Input label="Travel dates" name="dates" type="date" /><Select label="Dates are flexible" name="flexible" options={["Yes", "No"]} /><Select label="Trip duration" name="duration" options={["1–3 days", "4–7 days", "8–14 days", "15+ days", "Not sure"]} /><Input label="Number of travellers" name="travellers" type="number" placeholder="e.g. 2" min={1} /></div></div>
    <div className="form-step" hidden={step !== 3}><h2>What makes a trip yours?</h2><p>Share preferences so we can make a thoughtful first proposal.</p><div className="form-grid"><Select label="Approximate budget per person" name="budget" options={["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000+", "Not decided"]} /><Select label="Accommodation preference" name="accommodation" options={["Comfortable", "Boutique", "Homestay", "Luxury", "Open to suggestions"]} /><Select label="Trip type" name="tripType" options={["Solo", "Couple", "Family", "Friends", "Other"]} /><label className="field"><span>Special requirements or interests</span><textarea {...register("requirements")} rows={4} placeholder="Anything you would love us to know?" /></label></div></div>
    <div className="form-step" hidden={step !== 4}><h2>How can we reach you?</h2><p>We’ll use these details to follow up about your travel inquiry.</p><div className="form-grid"><Input label="Your name" name="name" required placeholder="Full name" /><Input label="Email address" name="email" required type="email" placeholder="you@example.com" /><Input label="Phone number" name="phone" type="tel" required placeholder="Include country code" /><Select label="Preferred follow-up" name="followup" options={["Email", "WhatsApp", "Either"]} /><label className="consent-field"><input {...register("whatsappConsent")} type="checkbox" /> I’m happy to continue the conversation on WhatsApp.</label></div></div>
    <div className="form-actions">{step > 1 && <button type="button" className="button button-outline" onClick={() => setStep(step - 1)}><Icon name="arrow-left" /> Back</button>}{step < 4 ? <button type="button" className="button button-forest" onClick={nextStep}>Continue <span><Icon name="arrow-up-right" /></span></button> : <button className="button button-forest" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : <>Send trip inquiry <Icon name="arrow-up-right" /></>}</button>}</div>
    {submitError && <p className="form-error" role="alert">{submitError}</p>}
    {params.get("itinerary") && <p className="form-context">Starting from the {params.get("itinerary")?.replaceAll("-", " ")} sample route. You can change any detail.</p>}
  </form></div>;
}
