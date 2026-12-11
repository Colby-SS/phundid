import Image from "next/image";
import Link from "next/link";
import { LOAN_PORTAL_URL, PHONE_DISPLAY, PHONE_HREF, SUPPORT_EMAIL } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="wave-holder" aria-hidden="true">
        <span className="wave wave-bottom" />
      </div>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-row">
            <div className="footer-brand">
              <Link href="/" aria-label="Phundid home">
                <Image src="/media/logo-footer.png" alt="Phundid" width={906} height={186} />
              </Link>
              <p>Dental financing that makes sense.</p>
              <div className="footer-contact">
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </div>
            </div>
            <nav className="footer-col" aria-label="Company">
              <h2>Company</h2>
              <ul>
                <li>
                  <Link href="/apply-for-a-loan">Apply for a Loan</Link>
                </li>
                <li>
                  <a href={LOAN_PORTAL_URL} target="_blank" rel="noopener noreferrer">
                    Loan Portal<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <Link href="/contact">Contact Us</Link>
                </li>
              </ul>
            </nav>
            <nav className="footer-col" aria-label="Legal">
              <h2>Legal</h2>
              <ul>
                <li>
                  <Link href="/terms-of-use">Terms of Use</Link>
                </li>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/payment-and-billing-policy">Payment &amp; Billing Policy</Link>
                </li>
              </ul>
            </nav>
          </div>
          <p className="footer-bottom">© Copyright {year}. Phundid. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
