import PageTitle from "@/components/PageTitle";
import LeadForm from "@/components/LeadForm";
import { PHONE_DISPLAY, PHONE_HREF, SUPPORT_EMAIL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Learn how to add Phundid dental financing to your office. Offer in-house payment plans while Phundid manages payments and collections for you.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Contact Us" path="/contact" />
      <section className="page-body">
        <div className="wrap">
          <div className="narrow">
            <div className="card">
              <h2 className="card-title">Learn More About Adding Phundid Dental Financing to Your Office</h2>
              <p className="card-sub">
                Prefer to talk? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> or email{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
              </p>
              <LeadForm source="contact page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
