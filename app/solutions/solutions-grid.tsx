"use client";

import { useRef } from "react";
import { SOLUTIONS } from "@/components/solutions/solutions-data";
import { SolutionBlock, useSolutionPlatesReveal } from "@/components/solutions/solution-block";

export default function SolutionsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  useSolutionPlatesReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-stone-paper px-6 py-24 text-wi-graphite sm:px-10 sm:py-32"
    >
      <div className="relative mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-28 sm:gap-20">
          {SOLUTIONS.map((solution, i) => (
            <SolutionBlock key={solution.num} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
