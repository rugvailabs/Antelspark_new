"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/components/work/projects-data";
import { ProjectPanel } from "@/components/work/project-panel";
import { useProjectReveal } from "@/components/work/use-project-reveal";

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectReveal(sectionRef);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-graphite px-6 py-28 text-wi-stone-paper sm:px-10 sm:py-40"
    >

      {/* vertical ghost label */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-24 hidden select-none font-wi-display text-[9rem] font-extrabold uppercase leading-none text-wi-stone-paper/[0.04] lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Selected Work
      </span>

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-20 flex flex-col gap-6 sm:mb-28 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              Selected Work
            </p>
            <h2 className="max-w-[14ch] font-wi-display text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.92]">
              Two builds, start to finish.
            </h2>
          </div>
          <a
            href="/work"
            className="group inline-flex items-center gap-1.5 font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-steel-line/70 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
          >
            All Work
            <ArrowUpRight
              size={13}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="grid grid-cols-12 gap-y-24 sm:gap-x-6">
          {PROJECTS.map((project, i) => (
            <ProjectPanel key={project.num} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
