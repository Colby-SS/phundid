"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

// Stores first- and last-touch UTMs / click IDs so the contact form can send them
// to HighLevel, and appends them to outbound TurnKey Lender links.
export default function Attribution() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
