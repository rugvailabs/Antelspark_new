import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import Ecosystem from "@/components/sections/ecosystem";
import CTA from "@/components/sections/cta";
import FAQSection from "@/components/faq-section";
import { SOLUTIONS_FAQS } from "@/components/faq-data";
import SolutionsGrid from "./solutions-grid";

export const metadata: Metadata = {
  title: "AI & Intelligent Automation Solutions — Antelspark",
  description:
    "Practical AI and automation that remove real busywork — agents, retrieval, forecasting, and document & vision systems built for your data, not a generic demo.",
};

export default function SolutionsPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Solutions"
          eyebrow="AI & Intelligent Automation"
          title="Four AI problems we solve more than any other."
          description="Practical AI and automation that remove real busywork — agents, workflows, and models built for your data, not a generic demo."
        />
        <SolutionsGrid />
        <Ecosystem />
        <FAQSection eyebrow="FAQ" title="AI & Automation — questions, answered." faqs={SOLUTIONS_FAQS} tone="stone" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
