import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import CTA from "@/components/sections/cta";
import TechGrid from "./tech-grid";

export const metadata: Metadata = {
  title: "Technology & Expertise — Antelspark",
  description:
    "The platforms, tools, and capabilities behind our BI & Reporting, Data Engineering, Cloud & DevOps, Managed IT, Enterprise Integration, and Resource Augmentation services.",
};

export default function TechnologyPage() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb="Technology & Expertise"
          eyebrow="Technology & Expertise"
          title="The platforms and tools behind our delivery."
          description="A working stack, organised by service area — the technologies we administer, build on, and support day to day across BI & Reporting, Data Engineering, Cloud & DevOps, Managed IT Services, Enterprise Integration, and Resource Augmentation."
        />
        <TechGrid />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
