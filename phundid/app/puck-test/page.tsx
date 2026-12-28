import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PuckEditor from "./puck-editor";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Test-only route. Hidden unless PUCK_TEST=true is set (never set in production).
export default function PuckTestPage() {
  if (process.env.PUCK_TEST !== "true") notFound();
  return <PuckEditor />;
}
