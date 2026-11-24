"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SOLUTIONS } from "@/components/solutions/solutions-data";
import { SolutionBlock, useSolutionPlatesReveal } from "@/components/solutions/solution-block";

export default function Solutions() {
  const sectionRef = useRef<HTMLElement>(null);
  useSolutionPlatesReveal(sectionRef);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-stone-paper px-6 py-28 text-wi-graphite sm:px-10 sm:py-40"
    >

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-24 flex flex-col gap-6 sm:mb-32 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              AI & Intelligent Automation
            </p>
            <h2 className="max-w-[16ch] font-wi-display text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.92]">
              Four AI problems we solve more than any other.
            </h2>
          </div>
          <a
            href="/solutions"
            className="group inline-flex items-center gap-1.5 font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-steel/70 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
          >
            Explore AI Solutions
            <ArrowUpRight size={13} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex flex-col gap-28 sm:gap-20">
          {SOLUTIONS.map((solution, i) => (
            <SolutionBlock key={solution.num} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
