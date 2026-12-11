import Link from "next/link";
import PageTitle from "@/components/PageTitle";

export const metadata = { title: "Page Not Found" };

// Matches the 404 page from the original HighLevel site.
export default function NotFound() {
  return (
    <>
      <PageTitle title="404 - Page Not Found" />
      <section className="page-body not-found">
        <div className="wrap">
          <p className="heading" aria-hidden="true">
            404
          </p>
          <p>Sorry, the page you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="btn">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
