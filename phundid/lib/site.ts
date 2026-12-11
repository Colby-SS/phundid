export const SITE_URL = "https://phundid.com";
export const SITE_NAME = "Phundid";
export const PHONE_DISPLAY = "(385) 293-3600";
export const PHONE_E164 = "+13852933600";
export const PHONE_HREF = "tel:+1-385-293-3600";
export const LOAN_PORTAL_URL = "https://phundid.turnkey-lender.com/Account/Login";
export const APPLY_IFRAME_URL = "https://phundid.turnkey-lender.com/Lending#/";
export const SUPPORT_EMAIL = "contact@phundid.com";

// Search engines may index the site only when ALLOW_INDEXING=true is set on the
// production deployment (turn it on when phundid.com points at Vercel). Until then
// every page is noindex so the vercel.app copy never competes with the live site.
export const INDEXABLE =
  process.env.ALLOW_INDEXING === "true" && (process.env.VERCEL_ENV ?? "production") === "production";
