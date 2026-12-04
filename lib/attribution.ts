const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
] as const;

export type Attribution = Partial<Record<(typeof KEYS)[number], string>> & {
  landing_page?: string;
  referrer?: string;
  first_seen?: string;
};

const FIRST = "phundid_first_touch";
const LAST = "phundid_last_touch";

function read(key: string): Attribution | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: Attribution) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const touch: Attribution = {};
  for (const k of KEYS) {
    const v = params.get(k);
    if (v) touch[k] = v;
  }
  const hasParams = Object.keys(touch).length > 0;
  const externalReferrer =
    document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : undefined;

  if (hasParams || externalReferrer || !read(FIRST)) {
    const stamped: Attribution = {
      ...touch,
      landing_page: window.location.pathname,
      referrer: externalReferrer,
      first_seen: new Date().toISOString(),
    };
    if (!read(FIRST)) write(FIRST, stamped);
    if (hasParams || externalReferrer) write(LAST, stamped);
  }
}

export function getAttribution(): { first: Attribution | null; last: Attribution | null } {
  return { first: read(FIRST), last: read(LAST) ?? read(FIRST) };
}
