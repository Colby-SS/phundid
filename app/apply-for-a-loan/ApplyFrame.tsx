import { APPLY_IFRAME_URL } from "@/lib/site";

// TurnKey Lender application, embedded exactly as on the live site.
// (UTM passthrough to TurnKey can be added once TurnKey confirms it reads them.)
export default function ApplyFrame() {
  return <iframe className="apply-frame" src={APPLY_IFRAME_URL} title="Apply for a Loan" />;
}
