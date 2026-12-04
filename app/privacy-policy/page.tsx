import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Phundid" };

export default function Page() {
  return <LegalPage title="Privacy Policy" file="privacy-policy.html" />;
}
