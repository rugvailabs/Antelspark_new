import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import FAQSection from "@/components/faq-section";
import { FREELANCER_FAQS } from "@/components/faq-data";
import FreelancerContent from "./freelancer-content";

export const metadata: Metadata = {
  title: "Freelancer Registration — Antelspark",
  description:
    "Register your interest in freelance work with Antelspark — tell us your skills, experience, and availability.",
};

export default function FreelancersPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Freelancers"
          eyebrow="Join Our Network"
          title="Register as a freelancer."
          description="Tell us about your skills, experience, and availability — we'll reach out when a project is a genuine fit for what you do."
        />
        <FreelancerContent />
        <FAQSection eyebrow="FAQ" title="Before you apply." faqs={FREELANCER_FAQS} tone="graphite" />
      </main>
      <Footer />
    </>
  );
}
