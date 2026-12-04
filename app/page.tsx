import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container">
          <h1>
            Dental <span>financing</span> that makes sense
          </h1>
          <h2>We give providers tools to confidently say &quot;yes&quot; to patients with bad credit.</h2>
          {/* On the live site this button has no link; it now goes to the contact form. */}
          <Link href="/contact" className="btn">
            Learn More
          </Link>
        </div>
      </section>

      <section className="split">
        <div className="container">
          <div className="split-title">
            <h2>Why Us?</h2>
            <div className="bar" />
          </div>
          <div className="split-body">
            <p>
              Many patients have steady income but low credit scores, leaving them with few financing options. Even
              patients with good credit often face sky-high medical financing rates. Turning these patients away—or
              relying on outside lenders—can mean lost revenue.
            </p>
            <p>Some practices try offering their own payment plans, but that brings challenges:</p>
            <ul>
              <li>Patients may stop paying once treatment is complete</li>
              <li>Past-due accounts often lead to negative reviews or unhappy patients</li>
              <li>Staff get stuck chasing payments and dealing with conflict</li>
            </ul>
            <p className="accent">
              Phundid eliminates these problems so you can offer payment options without the headaches.
            </p>
          </div>
        </div>
      </section>

      <section className="split green">
        <div className="container">
          <div className="split-title">
            <h2>How it Works</h2>
            <div className="bar" />
          </div>
          <div className="split-body">
            <p>
              <strong>
                Phundid lets you offer in-house financing while outsourcing all payment management and
                collections—at no cost to your office.
              </strong>
            </p>
            <p>Here’s how it works:</p>
            <ol>
              <li>
                We evaluate the patient’s credit score and financial profile and suggest payment terms based on their
                ability to pay
              </li>
              <li>You decide whether to approve the case, or you can customize the terms</li>
              <li>
                Patients pay Phundid - <strong>100% of the principal goes to you</strong>
              </li>
              <li>We report payments to the credit bureaus, helping incentivize on-time payments</li>
            </ol>
            <p>
              If payments aren’t consistent, you can cancel the treatment plan and the patient receives a refund of
              what they’ve paid.
            </p>
          </div>
        </div>
      </section>

      <section className="split">
        <div className="container">
          <div className="split-title">
            <h2>Join Us</h2>
            <div className="bar" />
          </div>
          <div className="split-body">
            <p>
              Let Phundid handle the uncomfortable conversations so your team can stay focused on patient care—not
              collections.
            </p>
            <p>Because you control all approval decisions and payment terms, you can confidently tell every patient:</p>
            <p className="accent">“You qualify for financing.”</p>
            <div className="cta">
              <Link href="/contact" className="btn">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
