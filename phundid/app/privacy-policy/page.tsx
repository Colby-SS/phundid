import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Phundid collects, uses and shares your information, plus our SMS terms, cookie use and the privacy choices you have as a patient or visitor.",
  path: "/privacy-policy",
});

export default function Page() {
  return <LegalPage title="Privacy Policy" file="privacy-policy.html" path="/privacy-policy" />;
}
