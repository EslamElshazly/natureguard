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
    <div className="pb-16 my-12 bg-[#F3F8F4]">
      <div className="pt-0">
        <ContactHeader />
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-3">
        <ContactInfo />
        <ContactForm />
      </section>
    </div>
  );
}
