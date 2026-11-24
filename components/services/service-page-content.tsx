"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import type { ServicePageData } from "./services-data";
import FAQSection from "@/components/faq-section";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ServicePageContent({
  service,
  related,
}: {
  service: ServicePageData;
  related: ServicePageData[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".svc-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: (i % 5) * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 92%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".svc-step").forEach((step, i) => {
        gsap.fromTo(
          step,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 92%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef}>
      {/* ===== overview + what's included ===== */}
      <section className="wi-noise relative bg-wi-stone-paper px-6 py-20 text-wi-graphite sm:px-10 sm:py-28">
        <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-14 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-10">
          <div className="sm:sticky sm:top-28 sm:self-start">
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              Overview
            </p>
            <p className="max-w-[36ch] font-wi-body text-[15px] leading-relaxed text-wi-graphite/70">
              {service.overview}
            </p>
          </div>

          <div>
            <p className="mb-6 font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel">
              What&rsquo;s Included
            </p>
            <ul className="flex flex-col">
              {service.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="svc-item flex items-center gap-4 border-t border-wi-graphite/20 py-5 last:border-b"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-wi-orange" />
                  <span className="font-wi-display text-[15.5px] font-bold uppercase leading-tight text-wi-graphite sm:text-[17px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== approach ===== */}
      <section className="wi-noise relative bg-wi-graphite px-6 py-20 text-wi-stone-paper sm:px-10 sm:py-28">
        <div className="relative mx-auto max-w-[1320px]">
          <div className="mb-14 sm:mb-16">
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              Our Approach
            </p>
            <h2 className="max-w-[22ch] font-wi-display text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold uppercase leading-[0.94]">
              How we deliver {service.title.toLowerCase()}.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-6">
            {service.approach.map((step, i) => (
              <div key={step.title} className="svc-step border-t border-wi-steel/30 pt-6">
                <span className="font-wi-mono text-xs text-wi-orange">0{i + 1}</span>
                <h3 className="mt-3 font-wi-display text-2xl font-extrabold uppercase">
                  {step.title}
                </h3>
                <p className="mt-3 font-wi-body text-[14px] leading-relaxed text-wi-stone-paper/70">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== deliverables ===== */}
      <section className="wi-noise relative bg-wi-stone-paper px-6 py-20 text-wi-graphite sm:px-10 sm:py-28">
        <div className="relative mx-auto max-w-[1320px]">
          <p className="mb-6 font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel">
            Deliverables
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((item, i) => (
              <div key={item} className="svc-item border border-wi-graphite/20 bg-wi-stone p-6">
                <span className="font-wi-mono text-[11px] text-wi-orange">0{i + 1}</span>
                <p className="mt-3 font-wi-body text-[14.5px] font-medium leading-snug text-wi-graphite">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <FAQSection
        eyebrow="FAQ"
        title={`${service.title} — questions, answered.`}
        faqs={service.faqs}
        tone="stone"
      />

      {/* ===== related services ===== */}
      {related.length > 0 ? (
        <section className="relative border-t border-wi-steel/30 bg-wi-graphite px-6 py-16 text-wi-stone-paper sm:px-10">
          <div className="mx-auto max-w-[1320px]">
            <p className="mb-8 font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel-line/60">
              Also in {service.category}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group flex items-center justify-between border border-wi-steel/30 px-5 py-4 transition-colors hover:border-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
                >
                  <span className="font-wi-display text-base font-extrabold uppercase leading-tight">
                    {r.title}
                  </span>
                  <ArrowRight size={15} strokeWidth={2} className="shrink-0 text-wi-steel transition-transform duration-150 group-hover:translate-x-1 group-hover:text-wi-orange" />
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
