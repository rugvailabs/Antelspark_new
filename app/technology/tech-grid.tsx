"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TECH_CATEGORIES } from "@/components/technology/tech-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TechGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".tech-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: (i % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="wi-noise relative bg-wi-stone-paper px-6 py-20 text-wi-graphite sm:px-10 sm:py-28"
    >
      <div className="relative mx-auto max-w-[1320px]">
        <p className="mb-6 font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel">
          Stack — By Service Area
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((cat) => (
            <div
              key={cat.num}
              className="tech-card flex flex-col gap-5 border border-wi-graphite/20 bg-wi-stone p-7"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-wi-display text-xl font-extrabold uppercase leading-tight text-wi-graphite">
                  {cat.title}
                </h3>
                <span className="font-wi-mono text-[11px] text-wi-orange">{cat.num}</span>
              </div>

              <p className="font-wi-body text-[13.5px] leading-relaxed text-wi-graphite/65">
                {cat.desc}
              </p>

              <div className="flex flex-wrap gap-2 border-t border-wi-graphite/15 pt-5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center border border-wi-graphite/20 bg-wi-stone-paper px-2.5 py-1.5 font-wi-mono text-[10px] uppercase tracking-[0.06em] text-wi-graphite/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
