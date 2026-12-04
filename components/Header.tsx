import Link from "next/link";
import { LOAN_PORTAL_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo" aria-label="Phundid home">
          <img src="/media/logo.png" alt="Phundid" width={195} height={40} />
        </Link>
        <div className="header-right">
          <a
            href={LOAN_PORTAL_URL}
            className="loan-portal"
            target="_blank"
            rel="noreferrer noopener"
            data-track="loan_portal_click"
          >
            Loan Portal
          </a>
          <a href={PHONE_HREF} className="phone-pill" data-track="phone_click">
            <svg viewBox="0 0 512 512" aria-hidden="true">
              <path d="M497.4 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.7 370.7 0 0 1 130.6 204.1l60.6-49.6a23.9 23.9 0 0 0 6.9-28l-48-112A24.2 24.2 0 0 0 122.6.6l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.3 24.3 0 0 0-14-27.6z" />
            </svg>
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </header>
  );
}
