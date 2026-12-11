"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LOAN_PORTAL_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Phundid home">
          <Image src="/media/logo.png" alt="Phundid" width={453} height={93} priority />
        </Link>
        <nav className="header-actions" aria-label="Main">
          <a
            href={LOAN_PORTAL_URL}
            className="loan-portal"
            target="_blank"
            rel="noopener noreferrer"
            data-track="loan_portal_click"
          >
            Loan Portal<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a href={PHONE_HREF} className="btn btn--ghost phone-pill" data-track="phone_click">
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
          <a href={PHONE_HREF} className="phone-icon-btn" aria-label={`Call ${PHONE_DISPLAY}`} data-track="phone_click">
            <PhoneIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}
