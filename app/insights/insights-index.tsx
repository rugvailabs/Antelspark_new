"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { FEATURED, MORE } from "@/components/insights/insights-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ALL = [FEATURED, ...MORE];

export default function InsightsIndex() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".idx-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (i % 4) * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 90%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="wi-noise relative bg-wi-graphite px-6 py-24 text-wi-stone-paper sm:px-10 sm:py-32"
    >
      <div className="relative mx-auto max-w-[1100px]">
        {ALL.map((article, i) => {
          const featured = i === 0;
          return (
            <a
              key={article.num}
              href="/insights"
              className="idx-row group block border-t border-wi-steel/30 py-10 transition-colors last:border-b last:border-wi-steel/30 hover:bg-wi-stone-paper/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange sm:py-12"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
                <span className="shrink-0 font-wi-mono text-[11px] text-wi-orange sm:w-10 sm:pt-1.5">
                  {article.num}
                </span>
                <div className="flex-1">
                  <p className="mb-2.5 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-sand">
                    {article.tag}
                  </p>
                  <h2
                    className={`font-wi-display font-extrabold uppercase leading-[0.98] transition-transform duration-200 group-hover:translate-x-1.5 ${
                      featured
                        ? "text-[clamp(2rem,4.4vw,3.4rem)]"
                        : "text-[clamp(1.4rem,2.6vw,1.9rem)]"
                    }`}
                  >
                    {article.title}
                  </h2>
                  {article.dek ? (
                    <p className="mt-4 max-w-[60ch] font-wi-body text-[14.5px] leading-relaxed text-wi-stone-paper/65">
                      {article.dek}
                    </p>
                  ) : null}
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={2}
                  className="shrink-0 self-start text-wi-steel transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-wi-orange sm:pt-1.5"
                />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
