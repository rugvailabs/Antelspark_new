import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import CTA from "@/components/sections/cta";
import FAQSection from "@/components/faq-section";
import { ABOUT_FAQS } from "@/components/faq-data";
import AboutContent from "./about-content";

export const metadata: Metadata = {
  title: "About — Antelspark",
  description:
    "Antelspark designs, builds, and runs the software, systems, and digital presence businesses run on — from first idea through launch and the years of growth after it.",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="About"
          eyebrow="Who We Are"
          title="A technology partner built to stay in the room."
          description="Antelspark designs, builds, and runs the software, systems, and digital presence businesses run on — from first idea through launch and the years of growth after it."
        />
        <AboutContent />
        <FAQSection eyebrow="FAQ" title="About Antelspark — answered." faqs={ABOUT_FAQS} tone="stone" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
