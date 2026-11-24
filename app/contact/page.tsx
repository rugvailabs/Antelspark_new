import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import FAQSection from "@/components/faq-section";
import { CONTACT_FAQS } from "@/components/faq-data";
import ContactContent from "./contact-content";

export const metadata: Metadata = {
  title: "Contact — Antelspark",
  description:
    "Tell Antelspark what you're building. Reach us at hello@antelspark.com.",
};

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Contact"
          eyebrow="Start the Conversation"
          title="Tell us what you're building."
          description="No slide deck, just a real conversation about what you're trying to solve and whether we're the right team to solve it."
        />
        <ContactContent />
        <FAQSection eyebrow="FAQ" title="Before you send that." faqs={CONTACT_FAQS} tone="graphite" />
      </main>
      <Footer />
    </>
  );
}
