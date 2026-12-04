import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Attribution from "@/components/Attribution";
import "./globals.css";

const headline = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-headline",
  display: "swap",
});

const content = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-content",
  display: "swap",
});

const description =
  "Phundid helps dentists offer financing to patients that makes sense. Yes, you're approved!";

export const metadata: Metadata = {
  metadataBase: new URL("https://phundid.com"),
  title: "Phundid - Dental Financing",
  description,
  openGraph: {
    type: "website",
    title: "Phundid - Dental Financing",
    description,
    images: ["/media/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phundid - Dental Financing",
    description,
    images: ["/media/og-image.jpg"],
  },
};

const trackingId = process.env.NEXT_PUBLIC_HL_TRACKING_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headline.variable} ${content.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Attribution />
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
