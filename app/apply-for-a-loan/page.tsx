import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ApplyFrame from "./ApplyFrame";

export const metadata: Metadata = {
  title: "Apply for a Loan | Phundid",
  description: "Apply for a loan with Phundid.",
};

export default function ApplyPage() {
  return (
    <>
      <PageTitle title="Apply for a Loan" />
      <section className="page-body">
        <div className="container">
          <div className="inner">
            <ApplyFrame />
          </div>
        </div>
      </section>
    </>
  );
}
