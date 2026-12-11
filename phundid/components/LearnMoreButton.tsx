"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import LeadForm from "./LeadForm";
import { CrossIcon } from "./Icons";

// "Learn More" button that opens the lead form in a popup, like the HighLevel site did.
// Accessible dialog: focus moves in, Tab stays inside, Escape or the backdrop closes it,
// and focus returns to the button.
export default function LearnMoreButton({ source = "popup" }: { source?: string }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const card = cardRef.current;
    card?.querySelector<HTMLInputElement>("input:not([tabindex='-1'])")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !card) return;
      const items = Array.from(
        card.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([tabindex='-1'])"),
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="btn"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        data-track="learn_more_click"
      >
        Learn More
      </button>
      {open
        ? createPortal(
        <div className="popup-overlay" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div ref={cardRef} className="popup-card card" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <button type="button" className="popup-close" aria-label="Close" onClick={close}>
              <CrossIcon />
            </button>
            <Image className="popup-logo" src="/media/logo.png" alt="" width={453} height={93} />
            <h2 id={titleId} className="card-title">
              Learn More About Adding Phundid Dental Financing to Your Office
            </h2>
            <p className="card-sub" style={{ textAlign: "center" }}>
              Leave your details and we&apos;ll reach out.
            </p>
            <LeadForm source={source} />
          </div>
        </div>,
            document.body,
          )
        : null}
    </>
  );
}
