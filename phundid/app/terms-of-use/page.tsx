import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms of Use",
  description:
    "The terms that govern your use of Phundid.com, including Phundid's role as a service provider to your dental office and not a lender.",
  path: "/terms-of-use",
});

export default function Page() {
  return <LegalPage title="Terms of Use" file="terms-of-use.html" path="/terms-of-use" />;
}
