import type { Metadata } from "next";
import { SITE_NAME } from "./site";

// Per-page metadata: unique title (brand added by the layout template),
// description (120–155 characters), canonical path and Open Graph.
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/media/og-image.jpg", alt: "Phundid dental financing" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/media/og-image.jpg"],
    },
  };
}
