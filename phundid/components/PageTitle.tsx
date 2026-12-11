import Link from "next/link";
import { SITE_URL } from "@/lib/site";

// Inner-page title band. When `path` is given, it also shows a small breadcrumb
// and outputs matching BreadcrumbList schema for search results.
export default function PageTitle({ title, intro, path }: { title: string; intro?: string; path?: string }) {
  const crumbs = path
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${path}` },
        ],
      }
    : null;

  return (
    <>
      <section className="page-title">
        <div className="wrap">
          {path ? (
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-current="page">{title}</li>
              </ol>
            </nav>
          ) : null}
          <h1>{title}</h1>
          {intro ? <p>{intro}</p> : null}
        </div>
      </section>
      <div className="wave-holder" aria-hidden="true">
        <span className="wave wave-top" />
      </div>
      {crumbs ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      ) : null}
    </>
  );
}
