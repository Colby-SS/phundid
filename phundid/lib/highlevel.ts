// Server-side HighLevel (LeadConnector API v2) helpers.
// Uses a Private Integration token. Never import this file from client code.

const API = "https://services.leadconnectorhq.com";
const VERSION = "2021-07-28";

export type Lead = {
  name?: string;
  phone: string;
  email: string;
  smsConsent: boolean;
  page?: string;
  note: string;
};

function credentials() {
  const testToken = process.env.HL_TEST_TOKEN;
  const testLocation = process.env.HL_TEST_LOCATION;
  if (testToken && testLocation) return { token: testToken, locationId: testLocation, testMode: true };
  const token = process.env.HL_TOKEN;
  const locationId = process.env.HL_LOCATION;
  if (!token || !locationId) return null;
  return { token, locationId, testMode: false };
}

async function hl(path: string, token: string, body: unknown, method: "POST" | "DELETE" = "POST") {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Version: VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`HighLevel ${path} ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

export async function sendLeadToHighLevel(lead: Lead) {
  const creds = credentials();
  if (!creds) throw new Error("HighLevel is not configured (set HL_TOKEN and HL_LOCATION)");

  const [firstName, ...rest] = (lead.name ?? "").trim().split(/\s+/);
  const tags = (process.env.HL_LEAD_TAGS ?? "website lead")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  if (lead.smsConsent) tags.push("sms consent");
  if (creds.testMode) tags.push("website test");

  const upsert = await hl("/contacts/upsert", creds.token, {
    locationId: creds.locationId,
    firstName: firstName || undefined,
    lastName: rest.join(" ") || undefined,
    email: lead.email,
    phone: lead.phone,
    source: "phundid.com contact form",
    // Tags are NOT set here: they're removed and re-added below so the
    // "tag added" workflow trigger fires on every submission, including repeat leads.
  });

  const contactId: string | undefined = upsert?.contact?.id;
  if (!contactId) throw new Error("HighLevel upsert returned no contact id");

  // Note first, so it's already on the contact when the workflow runs.
  await hl(`/contacts/${contactId}/notes`, creds.token, { body: lead.note });

  // Remove then re-add the lead tags. HighLevel's "Contact Tag added" trigger only
  // fires when a tag is newly added, so a returning contact would otherwise be missed.
  // A failed removal (e.g. brand-new contact with no tags) must not block the lead.
  try {
    await hl(`/contacts/${contactId}/tags`, creds.token, { tags }, "DELETE");
  } catch (err) {
    console.warn("HighLevel tag removal skipped", err);
  }
  await hl(`/contacts/${contactId}/tags`, creds.token, { tags });

  return { contactId, testMode: creds.testMode };
}
