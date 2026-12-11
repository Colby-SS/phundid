# phundid.com

Phundid's website: Next.js on Vercel, leads to HighLevel through its API. Same setup as Smile Clinic USA, built on the Smile Clinic design system with Phundid's brand (green, yellow, Source Sans + Montserrat).

## Pages
| Route | What it is |
|---|---|
| `/` | Hero (Learn More → popup form), Why Us, How it Works (4 steps), Join Us with inline form |
| `/apply-for-a-loan` | TurnKey Lender application (iframe) + links to open it in a new tab / Loan Portal |
| `/contact` | Lead form card |
| `/terms-of-use`, `/privacy-policy`, `/payment-and-billing-policy` | Legal copy, word for word, in `content/legal/*.html` |
| `/sitemap.xml`, `/robots.txt`, 404 | Generated |

## Deploy
Code lives in the `phundid/` folder of the repo (Vercel Root Directory = `phundid`).
Until GitHub auto-deploys work, deploy from that folder with `npx vercel --prod`.
The build copies the site images into `public/media/` if they're missing (`scripts/fetch-media.mjs`). Replace them with originals from the media handoff using the same names.

## Environment variables (Vercel → Settings → Environment Variables)
| Variable | Type | Purpose |
|---|---|---|
| `HL_TOKEN` | Secret | Phundid sub-account Private Integration token (`pit-…`) |
| `HL_LOCATION` | Config | Phundid Location ID |
| `HL_TEST_TOKEN`, `HL_TEST_LOCATION` | Secret/Config | Optional test mode: while both are set, leads go here |
| `HL_LEAD_TAGS` | Config | Comma-separated tags on every lead (default `website lead`) |
| `NEXT_PUBLIC_HL_TRACKING_ID` | Config | HighLevel external tracking ID (`tk_…`) |
| `ALLOW_INDEXING` | Config | Set to `true` only after phundid.com points here. Until then every page is `noindex` |

## Lead flow
Form (popup, Join Us section or Contact page) → `/api/lead` → HighLevel: upsert contact (phone as +1…), add tags (+ `sms consent` if checked), add a note with the form used, page, SMS consent, and first/last-touch UTMs and click IDs (`gclid`, `fbclid`, etc.). Honeypot + light rate limit; no personal details are stored in the browser.

## Design notes
- Brand green `#00A99D` is used for tints and the hero. Text on green, and green text on white, use the deeper `#007A71` so everything passes WCAG AA contrast.
- One dark "peak" section (How it Works). Waves are the original PNG shapes used as CSS masks, so they take any color.
- Motion: gentle fade-in on scroll, off for reduced-motion users.

## Go-live
1. Vercel Pro, env vars re-checked, HighLevel workflow on the lead tag.
2. Point phundid.com DNS at Vercel.
3. Set `ALLOW_INDEXING=true`, redeploy, submit `https://phundid.com/sitemap.xml` in Google Search Console.
