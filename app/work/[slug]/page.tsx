import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import CTA from "@/components/sections/cta";
import FAQSection from "@/components/faq-section";
import { CASE_STUDY_FAQS } from "@/components/faq-data";
import { PROJECTS } from "@/components/work/projects-data";
import CaseStudyContent from "./case-study-content";

// Fully static content enumerated via generateStaticParams — not a priority for
// Cache Components' instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Antelspark`,
    description: project.desc,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProject = PROJECTS.find((p) => p.slug !== slug);

  return (
    <>
      <SiteNav />
      <main id="top">
        <CaseStudyContent project={project} otherProject={otherProject} />
        <FAQSection eyebrow="FAQ" title={`${project.name} — questions, answered.`} faqs={CASE_STUDY_FAQS} tone="stone" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
