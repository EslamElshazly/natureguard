// Contact page that composes the header, contact details, and message form.
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactHeader } from "@/components/contact/contact-header";
import { ContactInfo } from "@/components/contact/contact-info";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send NatureGuard a question about an event, your account, or a campsite.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeader />
      <section className="shell grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <ContactInfo />
        <ContactForm />
      </section>
    </>
  );
}
