"use client";

import Link from "next/link";
import { useState } from "react";
import { getAttribution } from "@/lib/attribution";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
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
          attribution: getAttribution(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("sent");
      form.reset();
      // Push a conversion event for any analytics/pixels added later.
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "lead_submitted", form: "contact" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="lead-form">
        <img className="form-logo" src="/media/logo.png" alt="Phundid" />
        <p className="form-thanks">Thanks! We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      <img className="form-logo" src="/media/logo.png" alt="Phundid" />

      <label className="field-label" htmlFor="name">
        Full Name
      </label>
      <input id="name" name="name" type="text" placeholder="First Name" autoComplete="name" />

      <label className="field-label" htmlFor="phone">
        Phone *
      </label>
      <input id="phone" name="phone" type="tel" placeholder="Phone" autoComplete="tel" required />

      <label className="field-label" htmlFor="email">
        Email *
      </label>
      <div className="input-wrap">
        <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
        <input id="email" name="email" type="email" placeholder="Email" autoComplete="email" className="with-icon" required />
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

      <button type="submit" className="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Learn More"}
      </button>
      {status === "error" ? <p className="form-message error">{error}</p> : null}
    </form>
  );
}
