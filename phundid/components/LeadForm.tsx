"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { getAttribution } from "@/lib/attribution";
import { CheckIcon } from "./Icons";

type Status = "idle" | "sending" | "sent";
type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
  const email = String(data.get("email") ?? "").trim();
  if (!name) errors.name = "Please enter your name.";
  if (phone.length < 10 || phone.length > 11) errors.phone = "Please enter a 10-digit phone number.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  return errors;
}

// Lead form used on the Contact page, the Join Us section and the Learn More popup.
// Posts to /api/lead, which sends the lead to HighLevel. Nothing the person types
// is stored in the browser.
export default function LeadForm({ source }: { source: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  const id = (f: string) => `${uid}-${f}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          smsConsent: data.get("sms_consent") === "on",
          company: data.get("company"), // honeypot
          page: window.location.pathname,
          formSource: source,
          attribution: getAttribution(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("sent");
      form.reset();
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "lead_submitted", form: source });
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-thanks" role="status" aria-live="polite">
        <span className="dot-icon">
          <CheckIcon />
        </span>
        <h3>Thanks, we got it.</h3>
        <p>We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  const describedBy = (f: keyof Errors) => (errors[f] ? id(`${f}-err`) : undefined);

  return (
    <form ref={formRef} className="lead-form" onSubmit={onSubmit} noValidate aria-label="Learn more about Phundid">
      <div className="field">
        <label htmlFor={id("name")}>Full name</label>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Full name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
        />
        {errors.name ? (
          <span className="field-error" id={id("name-err")}>
            {errors.name}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={id("phone")}>
          Phone <span className="req">*</span>
        </label>
        <input
          id={id("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(555) 555-5555"
          required
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={describedBy("phone")}
        />
        {errors.phone ? (
          <span className="field-error" id={id("phone-err")}>
            {errors.phone}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={id("email")}>
          Email <span className="req">*</span>
        </label>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@yourpractice.com"
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
        />
        {errors.email ? (
          <span className="field-error" id={id("email-err")}>
            {errors.email}
          </span>
        ) : null}
      </div>

      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="consent">
        <input type="checkbox" name="sms_consent" />
        <span>
          By checking this box, I consent to receive messages from Phundid related to my account, or services I have
          requested. These messages may include appointment reminders and account notifications among others. Message
          frequency may vary. Message &amp; Data rates may apply. Reply HELP for help or STOP to opt-out.{" "}
          <Link href="/privacy-policy" target="_blank">
            Privacy Policy
          </Link>
        </span>
      </label>

      <button type="submit" className="btn btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Learn More"}
      </button>
      <p className="form-status" role="alert" aria-live="assertive">
        {serverError}
      </p>
    </form>
  );
}
