import { NextResponse } from "next/server";
import { sendLeadToHighLevel } from "@/lib/highlevel";

export const runtime = "nodejs";

type Touch = Record<string, string | undefined> | null;

function describe(label: string, t: Touch) {
  if (!t) return `${label}: (none)`;
  const parts = Object.entries(t)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`);
  return `${label}: ${parts.length ? parts.join(", ") : "(direct)"}`;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const phone = String(body.phone ?? "").trim().slice(0, 40);
  const smsConsent = body.smsConsent === true;
  const page = String(body.page ?? "").slice(0, 200);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  const attribution = (body.attribution ?? {}) as { first?: Touch; last?: Touch };
  const note = [
    "Website lead: phundid.com contact form",
    `Page: ${page || "/contact"}`,
    `SMS consent: ${smsConsent ? "yes (checked box)" : "no"}`,
    describe("First touch", attribution.first ?? null),
    describe("Last touch", attribution.last ?? null),
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const result = await sendLeadToHighLevel({ name, email, phone, smsConsent, page, note });
    return NextResponse.json({ ok: true, testMode: result.testMode });
  } catch (err) {
    console.error("lead submit failed", err);
    return NextResponse.json(
      { error: "Sorry, we couldn't send that. Please call (385) 293-3600." },
      { status: 502 },
    );
  }
}
