import PageTitle from "@/components/PageTitle";
import { APPLY_IFRAME_URL, LOAN_PORTAL_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Apply for a Loan",
  description:
    "Apply for dental treatment financing with Phundid. Fill out the application online, and your dental provider reviews it and sets your payment plan.",
  path: "/apply-for-a-loan",
});

export default function ApplyPage() {
  return (
    <>
      <PageTitle title="Apply for a Loan" path="/apply-for-a-loan" />
      <section className="page-body">
        <div className="wrap">
          <div className="card apply-card">
            {/* TurnKey Lender application, embedded exactly as on the original site. */}
            <iframe className="apply-frame" src={APPLY_IFRAME_URL} title="Phundid loan application" />
          </div>
          <p className="apply-help">
            Trouble with the form?{" "}
            <a href={APPLY_IFRAME_URL} target="_blank" rel="noopener noreferrer">
              Open the application in a new tab
            </a>
            . Already have a plan?{" "}
            <a href={LOAN_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              Log in to the Loan Portal
            </a>
            . Questions? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
