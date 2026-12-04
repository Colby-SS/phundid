import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use | Phundid" };

export default function Page() {
  return <LegalPage title="Terms of Use" file="terms-of-use.html" />;
}
