import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import CTA from "@/components/sections/cta";
import { ALL_SERVICES } from "@/components/services/services-data";
import ServicePageContent from "@/components/services/service-page-content";

// Fully static content enumerated via generateStaticParams — not a priority for
// Cache Components' instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} — Antelspark`,
    description: service.overview,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = ALL_SERVICES.filter((s) => s.slug !== slug && s.category === service.category);

  return (
    <>
      <SiteNav />
      <main id="top">
        <PageHero
          crumb={[{ label: "Services", href: "/#services" }, { label: service.title }]}
          eyebrow={service.category}
          title={service.title}
          description={service.overview}
        />
        <ServicePageContent service={service} related={related} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
