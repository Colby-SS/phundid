# phundid.com

A 1:1 rebuild of phundid.com, moved off HighLevel funnels onto the same setup as the Smile Clinic USA site: Next.js on Vercel, with the contact form posting to the HighLevel API.

## Pages
| Route | Notes |
|---|---|
| `/` | Hero, Why Us, How it Works, Join Us |
| `/apply-for-a-loan` | TurnKey Lender application in an iframe (same as the live site) |
| `/contact` | Lead form → `/api/lead` → HighLevel |
| `/terms-of-use`, `/privacy-policy`, `/payment-and-billing-policy` | Copy kept word for word in `content/legal/*.html` |

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in HighLevel values
npm run dev
```
`npm run dev` / `npm run build` first runs `scripts/fetch-media.mjs`, which copies the current site images into `public/media/` if they are missing. Drop the originals from the media handoff into `public/media/` with the same names to replace them.

## Environment variables (Vercel → Project → Settings → Environment Variables)
| Variable | Purpose |
|---|---|
| `HL_TOKEN`, `HL_LOCATION` | Phundid sub-account Private Integration token + Location ID |
| `HL_TEST_TOKEN`, `HL_TEST_LOCATION` | Test mode: while both are set, all leads go here (tagged `website test`) |
| `HL_LEAD_TAGS` | Comma-separated tags added to every lead (default `website lead`). Trigger the HighLevel workflow on one of these. |
| `NEXT_PUBLIC_HL_TRACKING_ID` | HighLevel external tracking ID (`tk_…`) |

Token scopes needed: contacts (read/write), contact tags, notes.

## Lead flow
The form creates or updates the contact (`/contacts/upsert`), adds the tags (plus `sms consent` when the box is checked), and adds a note with the page, SMS consent, and first- and last-touch UTMs / click IDs (captured in `lib/attribution.ts`). It has a honeypot field instead of the HighLevel form's Cloudflare Turnstile.

## Changes from the live site (deliberate)
- Both "Learn More" buttons link to `/contact` (they had no link).
- Page titles fixed: Contact and the legal pages were all titled "Privacy Policy | Phundid".
- The Cloudflare-obscured support email is written out as `contact@phundid.com`.
- One empty bullet removed from the Payment & Billing Policy.
- The footer year updates automatically.

## Go-live
1. Set the env vars in Vercel and deploy.
2. Submit a test lead and confirm it lands in HighLevel with tags and a note.
3. Remove the `HL_TEST_*` vars, redeploy, and test again.
4. Point the phundid.com DNS at Vercel.
