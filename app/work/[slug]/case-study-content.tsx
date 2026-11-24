"use client";

import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Construction } from "lucide-react";
import type { Project } from "@/components/work/projects-data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CaseStudyContent({
  project,
  otherProject,
}: {
  project: Project;
  otherProject?: Project;
}) {
  return (
    <>
      {/* ===== masthead — full-bleed project image ===== */}
      <section className="relative h-[72svh] min-h-[460px] overflow-hidden bg-wi-graphite pt-24 sm:pt-28">
        <div className="absolute inset-0">
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover saturate-[0.82]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 mix-blend-multiply"
            style={{
              background: `radial-gradient(120% 130% at 20% 10%, ${project.accent}55, #211f1c 85%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(21,19,15,0.92) 0%, rgba(21,19,15,0.2) 45%, rgba(21,19,15,0.35) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col justify-between px-6 sm:px-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex items-center gap-2 font-wi-mono text-[10.5px] uppercase tracking-[0.14em] text-wi-stone-paper/60"
          >
            <a href="/" className="transition-colors hover:text-wi-orange">
              Antelspark
            </a>
            <span aria-hidden="true">/</span>
            <a href="/work" className="transition-colors hover:text-wi-orange">
              Work
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-wi-sand">{project.name}</span>
          </motion.p>

          <div className="pb-10 sm:pb-16">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-4 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange"
            >
              Project {project.num} — {project.tag}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease }}
              className="font-wi-display text-[clamp(3rem,9vw,7rem)] font-extrabold uppercase leading-[0.88] text-wi-stone-paper"
            >
              {project.name}
            </motion.h1>
          </div>
        </div>
      </section>

      {/* ===== the brief ===== */}
      <section className="wi-noise relative bg-wi-stone-paper px-6 py-20 text-wi-graphite sm:px-10 sm:py-28">
        <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-12 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-10">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              The Brief
            </p>
            <p className="font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel">
              Discipline
            </p>
            <p className="mt-2 font-wi-display text-xl font-extrabold uppercase leading-tight">
              {project.tag}
            </p>
          </div>

          <div className="flex flex-col gap-8">
            <p className="max-w-[60ch] font-wi-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-extrabold uppercase leading-[1.05] text-wi-graphite">
              {project.desc}
            </p>

            {/* honest placeholder — no fabricated outcomes or metrics */}
            <div className="flex items-start gap-4 border border-dashed border-wi-steel-line/70 bg-wi-stone p-6">
              <Construction size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-wi-steel" />
              <div>
                <p className="font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel">
                  Full Case Study — Coming Soon
                </p>
                <p className="mt-2 max-w-[56ch] font-wi-body text-[14px] leading-relaxed text-wi-graphite/65">
                  The detailed walkthrough — challenge, approach, and outcome — for{" "}
                  {project.name} is being prepared and will be published here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== cross-navigation ===== */}
      <section className="relative border-t border-wi-steel/30 bg-wi-graphite px-6 py-10 text-wi-stone-paper sm:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/work"
            className="group inline-flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-steel-line/70 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
          >
            <ArrowLeft size={14} strokeWidth={2} className="transition-transform duration-150 group-hover:-translate-x-1" />
            All Work
          </a>
          {otherProject ? (
            <a
              href={`/work/${otherProject.slug}`}
              className="group inline-flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-stone-paper transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
            >
              Next Project — {otherProject.name}
              <ArrowRight size={14} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          ) : null}
        </div>
      </section>
    </>
  );
}
