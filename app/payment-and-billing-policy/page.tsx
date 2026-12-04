import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Payment & Billing Policy | Phundid" };

export default function Page() {
  return <LegalPage title="Payment & Billing Policy" file="payment-and-billing-policy.html" />;
}
