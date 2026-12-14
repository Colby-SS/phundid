import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Attribution from "@/components/Attribution";
import Reveal from "@/components/Reveal";
import { INDEXABLE, PHONE_E164, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";
import "./globals.css";

const headline = Source_Sans_3({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-headline",
  display: "swap",
});

const content = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-content",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Phundid - Dental Financing", template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
  // Google Search Console ownership (URL-prefix property for https://phundid.com)
  verification: { google: "ycbeqtkSLYBRW4gLtLCXlHUCOkfmnk36FgNuMe9vkCA" },
};

export const viewport: Viewport = {
  themeColor: "#007a71",
  width: "device-width",
  initialScale: 1,
};

// Organization markup: only facts that appear on the site.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/media/logo.png`,
  email: SUPPORT_EMAIL,
  telephone: PHONE_E164,
  description:
    "Phundid helps dental offices offer and manage in-house financing for their patients, handling payments and collections.",
};

// WebSite markup: tells search engines the site's name (shown instead of the bare domain).
const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const trackingId = process.env.NEXT_PUBLIC_HL_TRACKING_ID || process.env.HL_TRACKING_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headline.variable} ${content.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Attribution />
        <Reveal />
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([orgJsonLd, siteJsonLd]) }}
        />
        {trackingId ? (
          <Script
            src="https://link.msgsndr.com/js/external-tracking.js"
            data-tracking-id={trackingId}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
