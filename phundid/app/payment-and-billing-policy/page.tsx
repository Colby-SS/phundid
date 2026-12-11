import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Payment & Billing Policy",
  description:
    "How Phundid processes payments for your dental financing plan, and what happens with failed, late or missed payments, refunds and collections.",
  path: "/payment-and-billing-policy",
});

export default function Page() {
  return <LegalPage title="Payment & Billing Policy" file="payment-and-billing-policy.html" path="/payment-and-billing-policy" />;
}
