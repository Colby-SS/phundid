import { NextResponse } from "next/server";
import { sendLeadToHighLevel } from "@/lib/highlevel";
import { PHONE_DISPLAY } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Touch = Record<string, unknown> | null | undefined;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light per-instance throttle (serverless instances are short-lived, so this only
// blunts bursts; the honeypot handles most bots).
const hits = new Map<string, { n: number; t: number }>();
function throttled(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 8;
}

function clean(v: unknown, max: number) {
  return String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
}

function toE164(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith("1")) return `+${d}`;
  return null;
}

function describe(label: string, t: Touch) {
  if (!t || typeof t !== "object") return `${label}: (none)`;
  const parts = Object.entries(t)
    .filter(([, v]) => typeof v === "string" && v)
    .slice(0, 15)
    .map(([k, v]) => `${clean(k, 30)}=${clean(v, 200)}`);
  return `${label}: ${parts.length ? parts.join(", ") : "(direct)"}`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json({ error: `Too many tries. Please call ${PHONE_DISPLAY}.` }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) throw new Error("too large");
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const phone = toE164(clean(body.phone, 40));
  const smsConsent = body.smsConsent === true;
  const page = clean(body.page, 200) || "/";
  const formSource = clean(body.formSource, 40) || "website form";

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!phone) return NextResponse.json({ error: "Please enter a 10-digit phone number." }, { status: 400 });

  const attribution = (body.attribution ?? {}) as { first?: Touch; last?: Touch };
  const note = [
    "Website lead: phundid.com",
    `Form: ${formSource} on ${page}`,
    `SMS consent: ${smsConsent ? "yes (checked box)" : "no"}`,
    describe("First touch", attribution.first),
    describe("Last touch", attribution.last),
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const result = await sendLeadToHighLevel({ name, email, phone, smsConsent, page, note });
    return NextResponse.json({ ok: true, testMode: result.testMode });
  } catch (err) {
    console.error("lead submit failed", err);
    return NextResponse.json(
      { error: `Sorry, we couldn't send that. Please call ${PHONE_DISPLAY}.` },
      { status: 502 },
    );
  }
}
