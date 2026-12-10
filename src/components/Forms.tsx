"use client"

import { useState, useRef, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { submitInquiry } from "@/lib/inquiries.functions";
import { createMailtoSubmission } from "@/lib/contact-links";

type Kind = "newsletter" | "waitlist" | "contact";

export function SimpleForm({ kind }: { kind: Kind }) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "duplicate" | "error"
  >("idle");
  const [mailtoFallback, setMailtoFallback] = useState<string>();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    
    try {
      const data = {
          kind,
          full_name: String(form.get("full_name") || ""),
          email: String(form.get("email") || ""),
          message: String(form.get("message") || ""),
          consent: form.get("consent") === "on",
          website: String(form.get("website") || ""),
          source_url: window.location.href,
        } as const;
      const result = await submitInquiry({ data });
      setStatus(result.duplicate ? "duplicate" : "success");
    } catch {
      setMailtoFallback(createMailtoSubmission(`Growmati ${kind} submission`, Object.fromEntries(form.entries())));
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="form-success flex items-center gap-2 text-green-600 dark:text-green-400">
        <Check size={20} /> {kind === "newsletter" ? "Thanks for subscribing." : "Thank you."} Your details have been sent to info.growmati@gmail.com.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="simple-form flex flex-col gap-4">
      {kind !== "newsletter" && (
        <label className="flex flex-col gap-1 font-medium">
          Your name
          <input
            name="full_name"
            required
            placeholder="Full name"
            autoComplete="name"
            className="rounded border bg-background px-3 py-2 text-foreground"
          />
        </label>
      )}
      
      <label className="flex flex-col gap-1 font-medium">
        Email address
        <input
          name="email"
          required
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          className="rounded border bg-background px-3 py-2 text-foreground"
        />
      </label>
      
      {kind === "contact" && (
        <label className="flex flex-col gap-1 font-medium">
          What’s on your mind?
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Tell us a little about your orchard or idea"
            className="rounded border bg-background px-3 py-2 text-foreground resize-none"
          />
        </label>
      )}

      {/* Honeypot field for basic spam management */}
      <input
        name="website"
        className="honeypot hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="consent-line flex items-start gap-2 text-sm text-muted-foreground">
        <input name="consent" type="checkbox" required className="mt-1" /> 
        <span>I agree to be contacted about my request. My details will only be used to respond.</span>
      </label>

      {status === "duplicate" && (
        <p role="status" className="form-success text-amber-600 dark:text-amber-400">
          You’re already on the waitlist. We also sent this submission to info.growmati@gmail.com.
        </p>
      )}

      <Button type="submit" variant="default" disabled={status === "loading"} className="w-fit">
        {status === "loading"
          ? "Sending…"
          : kind === "newsletter"
            ? "Subscribe"
            : kind === "waitlist"
              ? "Join the waitlist"
              : "Send message"}{" "}
        <ArrowRight size={16} className="ml-2 inline" />
      </Button>

      {status === "error" && (
        <p role="alert" className="form-error text-destructive text-sm font-medium">
          We couldn’t email your details. Please send them to{" "}
          {mailtoFallback ? <a href={mailtoFallback} className="underline underline-offset-2">open a prefilled email to info.growmati@gmail.com</a> : <a href="mailto:info.growmati@gmail.com" className="underline underline-offset-2">info.growmati@gmail.com</a>}.
        </p>
      )}
    </form>
  );
}

export function NewsletterForm() {
  return <SimpleForm kind="newsletter" />;
}

export function AssessmentForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [mailtoFallback, setMailtoFallback] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const f = new FormData(event.currentTarget);
    const get = (key: string) => String(f.get(key) || "");

    try {
      const data = {
          kind: "assessment",
          full_name: get("full_name"),
          email: get("email"),
          phone: get("phone"),
          location: get("location"),
          crop: get("crop"),
          area: Number(get("area")),
          area_unit: get("area_unit") as "acres" | "hectares",
          tree_age: get("tree_age"),
          floor_management: get("floor_management"),
          irrigation: get("irrigation"),
          pruning_waste: get("pruning_waste"),
          carbon_program: get("carbon_program"),
          challenge: get("challenge"),
          consent: f.get("consent") === "on",
          website: get("website"),
          source_url: window.location.href,
        } as const;
      await submitInquiry({ data });
      setStatus("success");
      
      // Bring the confirmation into view without relying on an unregistered GSAP plugin.
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      setMailtoFallback(createMailtoSubmission("Growmati orchard assessment", Object.fromEntries(f.entries())));
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="assessment-success flex flex-col items-center justify-center text-center p-8 border rounded-lg bg-card text-card-foreground">
        <Check size={36} className="text-green-500 mb-4" />
        <h2 className="text-2xl font-bold tracking-tight">Thank you for sharing your story.</h2>
        <p className="text-muted-foreground mt-2">Your orchard details have been sent to info.growmati@gmail.com.</p>
      </div>
    );
  }

  const selectField = (name: string, label: string, options: string[]) => (
    <label key={name} className="flex flex-col gap-1 font-medium">
      {label}
      <select name={name} required defaultValue="" className="rounded border bg-background px-3 py-2 text-foreground">
        <option value="" disabled>
          Select an option
        </option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="assessment-form flex flex-col gap-8">
      {/* SECTION 01 */}
      <fieldset className="border p-6 rounded-lg flex flex-col gap-4">
        <legend className="px-2 font-bold text-lg">
          <span className="text-muted-foreground font-normal">01 / 04</span> Basic contact & location
        </legend>
        <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 font-medium">
            Full name
            <input name="full_name" required autoComplete="name" placeholder="Your full name" className="rounded border bg-background px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 font-medium">
            Phone / WhatsApp
            <input name="phone" required type="tel" autoComplete="tel" placeholder="+91 00000 00000" className="rounded border bg-background px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 font-medium">
            Email address
            <input name="email" required type="email" autoComplete="email" placeholder="you@example.com" className="rounded border bg-background px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 font-medium">
            Farm location / region
            <input name="location" required placeholder="City, state, country" className="rounded border bg-background px-3 py-2" />
          </label>
        </div>
      </fieldset>

      {/* SECTION 02 */}
      <fieldset className="border p-6 rounded-lg flex flex-col gap-4">
        <legend className="px-2 font-bold text-lg">
          <span className="text-muted-foreground font-normal">02 / 04</span> Farm & orchard profile
        </legend>
        <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectField("crop", "Primary crop", [
            "Mango",
            "Pomegranate",
            "Citrus / Oranges",
            "Apples",
            "Grapes",
            "Almonds / Nuts",
            "Other",
          ])}
          <label className="flex flex-col gap-1 font-medium">
            Total orchard area
            <div className="input-pair flex gap-2">
              <input name="area" type="number" min="0.01" step="any" required placeholder="0" className="rounded border bg-background px-3 py-2 grow" />
              <select name="area_unit" aria-label="Area unit" className="rounded border bg-background px-2 py-2">
                <option value="acres">Acres</option>
                <option value="hectares">Hectares</option>
              </select>
            </div>
          </label>
          {selectField("tree_age", "Age of main orchard trees", [
            "Newly planted (0 to 3 years)",
            "Young / Growing (3 to 8 years)",
            "Mature peak production (8 to 20 years)",
            "Old / Declining (20+ years)",
          ])}
        </div>
      </fieldset>

      {/* SECTION 03 */}
      <fieldset className="border p-6 rounded-lg flex flex-col gap-4">
        <legend className="px-2 font-bold text-lg">
          <span className="text-muted-foreground font-normal">03 / 04</span> Current practices
        </legend>
        <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectField("floor_management", "How do you manage the ground beneath trees?", [
            "Clean-tilled / Herbicide-treated bare soil",
            "Natural weed growth",
            "Intentional cover cropping / mulching",
          ])}
          {selectField("irrigation", "Primary irrigation method", [
            "Flood / Basin irrigation",
            "Drip / Micro-irrigation",
            "Sprinklers",
              "Rain-fed",
          ])}
          {selectField("pruning_waste", "How do you handle pruning waste?", [
            "Burn them",
            "Leave / chip on-site as mulch",
            "Sell / discard off-site",
            "Convert to compost / biochar",
          ])}
        </div>
      </fieldset>

      {/* SECTION 04 */}
      <fieldset className="border p-6 rounded-lg flex flex-col gap-4">
        <legend className="px-2 font-bold text-lg">
          <span className="text-muted-foreground font-normal">04 / 04</span> Goals & carbon readiness
        </legend>
        <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectField(
            "carbon_program",
            "Have you participated in a carbon credit program?",
            ["Yes", "No", "Not sure"]
          )}
          {selectField("challenge", "Your biggest challenge", [
            "High input / fertilizer costs",
            "Water scarcity / irrigation costs",
            "Soil degradation / low yields",
            "Finding new revenue streams / carbon markets",
            "Transitioning to sustainable methods",
          ])}
        </div>
      </fieldset>

      {/* Honeypot field for anti-spam tracking */}
      <input
        name="website"
        className="honeypot hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="consent-line flex items-start gap-2 text-sm text-muted-foreground">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>
          I consent to my information being used to assess my orchard and contact me. 
          I understand I can request access or deletion of my data by contacting growমাটি.
        </span>
      </label>

      <div className="flex flex-col gap-2">
        <Button variant="default" type="submit" disabled={status === "loading"} className="w-fit">
          {status === "loading" ? "Submitting…" : "Submit your orchard"}{" "}
          <ArrowRight size={16} className="ml-2 inline" />
        </Button>

        {status === "error" && (
          <p role="alert" className="form-error text-destructive text-sm font-medium mt-2">
            We couldn’t email your details. Please send them to{" "}
            {mailtoFallback ? <a href={mailtoFallback} className="underline underline-offset-2">open a prefilled email to info.growmati@gmail.com</a> : <a href="mailto:info.growmati@gmail.com" className="underline underline-offset-2">info.growmati@gmail.com</a>}.
          </p>
        )}
      </div>
    </form>
  );
}
