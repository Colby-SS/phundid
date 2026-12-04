import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  // Live site mistakenly titles this page "Privacy Policy | Phundid".
  title: "Contact Us | Phundid",
  description: "Learn more about adding Phundid dental financing to your office.",
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <section className="page-body">
        <div className="container">
          <div className="inner">
            <h2 className="contact-heading">Learn More About Adding Phundid Dental Financing to Your Office</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
