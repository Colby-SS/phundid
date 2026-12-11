import Image from "next/image";
import LearnMoreButton from "@/components/LearnMoreButton";
import LeadForm from "@/components/LeadForm";
import { CheckIcon, CrossIcon, ShieldIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Phundid - Dental Financing That Makes Sense",
  absoluteTitle: true,
  description:
    "Offer in-house dental financing to patients with low credit. Phundid handles payments and collections at no cost to your office, and you set the terms.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Image
          className="hero-photo"
          src="/media/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="wrap">
          <h1 id="hero-title">
            Dental <span>financing</span> that makes sense
          </h1>
          <p className="hero-sub">We give providers tools to confidently say &quot;yes&quot; to patients with bad credit.</p>
          <LearnMoreButton source="popup (hero)" />
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="wrap split">
          <div className="split-title" data-reveal>
            <h2 id="why-title" className="heading">
              Why Us?
            </h2>
            <span className="bar" aria-hidden="true" />
          </div>
          <div className="prose" data-reveal>
            <p className="lede">
              Many patients have steady income but low credit scores, leaving them with few financing options. Even
              patients with good credit often face sky-high medical financing rates. Turning these patients away — or
              relying on outside lenders — can mean lost revenue.
            </p>
            <div>
              <p>Some practices try offering their own payment plans, but that brings challenges:</p>
              <ul className="challenges">
                <li>
                  <span className="dot-icon">
                    <CrossIcon />
                  </span>
                  Patients may stop paying once treatment is complete
                </li>
                <li>
                  <span className="dot-icon">
                    <CrossIcon />
                  </span>
                  Past-due accounts often lead to negative reviews or unhappy patients
                </li>
                <li>
                  <span className="dot-icon">
                    <CrossIcon />
                  </span>
                  Staff get stuck chasing payments and dealing with conflict
                </li>
              </ul>
            </div>
            <p className="callout">
              <span className="dot-icon">
                <CheckIcon />
              </span>
              Phundid eliminates these problems so you can offer payment options without the headaches.
            </p>
          </div>
        </div>
      </section>

      <section className="section peak" aria-labelledby="how-title">
        <div className="wrap">
          <div className="center" data-reveal>
            <h2 id="how-title" className="heading">
              How it Works
            </h2>
            <span className="bar" aria-hidden="true" />
            <p className="peak-intro">
              Phundid lets you offer in-house financing while outsourcing all payment management and collections — at
              no cost to your office.
            </p>
          </div>
          <p className="visually-hidden">Here’s how it works:</p>
          <ol className="steps">
            <li data-reveal>
              <span className="step-label">Step 1</span>
              <p>
                We evaluate the patient’s credit score and financial profile and suggest payment terms based on their
                ability to pay
              </p>
            </li>
            <li data-reveal>
              <span className="step-label">Step 2</span>
              <p>You decide whether to approve the case, or you can customize the terms</p>
            </li>
            <li data-reveal>
              <span className="step-label">Step 3</span>
              <p>
                Patients pay Phundid - <strong>100% of the principal goes to you</strong>
              </p>
            </li>
            <li data-reveal>
              <span className="step-label">Step 4</span>
              <p>We report payments to the credit bureaus, helping incentivize on-time payments</p>
            </li>
          </ol>
          <p className="peak-note" data-reveal>
            <span className="dot-icon">
              <ShieldIcon />
            </span>
            If payments aren’t consistent, you can cancel the treatment plan and the patient receives a refund of what
            they’ve paid.
          </p>
        </div>
      </section>

      <section className="section join" aria-labelledby="join-title">
        <div className="wrap join-grid">
          <div className="prose" data-reveal>
            <div>
              <h2 id="join-title" className="heading">
                Join Us
              </h2>
              <span className="bar" aria-hidden="true" />
            </div>
            <p>
              Let Phundid handle the uncomfortable conversations so your team can stay focused on patient care — not
              collections.
            </p>
            <p>Because you control all approval decisions and payment terms, you can confidently tell every patient:</p>
            <p className="qualify">“You qualify for financing.”</p>
          </div>
          <div className="card" data-reveal>
            <h3 className="card-title">Learn more about adding Phundid to your office</h3>
            <p className="card-sub">Leave your details and we&apos;ll reach out.</p>
            <LeadForm source="join us section" />
          </div>
        </div>
      </section>
    </>
  );
}
