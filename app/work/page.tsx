import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import CTA from "@/components/sections/cta";
import FAQSection from "@/components/faq-section";
import { WORK_FAQS } from "@/components/faq-data";
import WorkGrid from "./work-grid";

export const metadata: Metadata = {
  title: "Our Work — Antelspark",
  description:
    "Selected Antelspark builds — product platforms designed and engineered end-to-end, from strategy through launch.",
};

export default function WorkPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Work"
          eyebrow="Selected Work"
          title="Two builds, start to finish."
          description="A small, deliberately short list — every project here was designed and engineered end-to-end by the same team that ships it."
        />
        <WorkGrid />
        <FAQSection eyebrow="FAQ" title="Our Work — questions, answered." faqs={WORK_FAQS} tone="stone" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
