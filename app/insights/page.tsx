import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import CTA from "@/components/sections/cta";
import FAQSection from "@/components/faq-section";
import { INSIGHTS_FAQS } from "@/components/faq-data";
import InsightsIndex from "./insights-index";

export const metadata: Metadata = {
  title: "Insights — Antelspark",
  description:
    "Perspectives on technology strategy, web development, AI & automation, and IT consulting from the Antelspark team.",
};

export default function InsightsPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Insights"
          eyebrow="Perspectives"
          title="What we're thinking about."
          description="Notes on technology strategy, the web, AI & automation, and the decisions that are expensive to get wrong."
        />
        <InsightsIndex />
        <FAQSection eyebrow="FAQ" title="Insights — questions, answered." faqs={INSIGHTS_FAQS} tone="stone" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
