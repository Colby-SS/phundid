import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="wave-bottom" aria-hidden="true" />
      <footer className="site-footer">
        <div className="container">
          <div className="footer-row">
            <Link href="/" className="footer-logo" aria-label="Phundid home">
              <img src="/media/logo-footer.png" alt="Phundid Logo" width={263} height={54} loading="lazy" />
            </Link>
            <nav className="footer-col" aria-label="Company">
              <h2>Company</h2>
              <Link href="/apply-for-a-loan">Apply for a Loan</Link>
              <Link href="/contact">Contact Us</Link>
            </nav>
            <nav className="footer-col" aria-label="Legal">
              <h2>Legal</h2>
              <Link href="/terms-of-use">Terms of Use</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/payment-and-billing-policy">Payment &amp; Billing Policy</Link>
            </nav>
          </div>
          <p className="footer-bottom">© Copyright {year}. Phundid. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
