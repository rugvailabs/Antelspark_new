"use client";

import { useRef } from "react";
import { PROJECTS } from "@/components/work/projects-data";
import { ProjectPanel } from "@/components/work/project-panel";
import { useProjectReveal } from "@/components/work/use-project-reveal";

export default function WorkGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-graphite px-6 py-24 text-wi-stone-paper sm:px-10 sm:py-32"
    >
      <div className="relative mx-auto max-w-[1320px]">
        <div className="grid grid-cols-12 gap-y-24 sm:gap-x-6">
          {PROJECTS.map((project, i) => (
            <ProjectPanel key={project.num} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
