"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Project = {
  num: string;
  name: string;
  code: string;
  tag: string;
  desc: string;
  accent: string;
  image: string;
  alt: string;
};

// Atmospheric art direction — swap for real case-study imagery when provided.
const PROJECTS: Project[] = [
  {
    num: "01",
    name: "ProSmash",
    code: "PS",
    tag: "Product Engineering",
    desc: "A custom platform built end-to-end — from product strategy through launch.",
    accent: "#b9502b",
    image: "/images/work-prosmash.jpg",
    alt: "CNC mill cutting steel with coolant spray",
  },
  {
    num: "02",
    name: "Kalanestham",
    code: "KL",
    tag: "Platform Design & Development",
    desc: "A ground-up digital platform designed and engineered for its specific audience.",
    accent: "#6e7050",
    image: "/images/work-kalanestham.jpg",
    alt: "Precision-engineered engine assembly in warm light",
  },
];

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const innerY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const first = index === 0;

  return (
    <div
      ref={panelRef}
      className={`proj-panel relative col-span-12 sm:col-span-8 ${
        first ? "sm:col-start-1" : "sm:col-start-5 sm:-mt-28"
      }`}
    >
      <motion.a
        href="#contact"
        whileHover="hover"
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
      >
        {/* frame */}
        <div className="proj-frame relative aspect-[16/11] overflow-hidden border border-wi-steel/40">
          <motion.div
            style={{ y: innerY }}
            variants={{ hover: { scale: 1.045 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -inset-y-[8%] inset-x-0"
          >
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover saturate-[0.75]"
            />
            {/* warm-industrial duotone grade */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background: `radial-gradient(120% 130% at ${first ? "18% 12%" : "82% 16%"}, ${project.accent}55, #211f1c 85%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(21,19,15,0.72) 0%, rgba(21,19,15,0.15) 40%, rgba(21,19,15,0.25) 100%)",
              }}
            />
            <span
              aria-hidden="true"
              className={`absolute select-none font-wi-display text-[11rem] font-extrabold leading-none text-wi-stone-paper/[0.05] sm:text-[15rem] ${
                first ? "-bottom-8 -right-4" : "-bottom-8 -left-4"
              }`}
            >
              {project.code}
            </span>
          </motion.div>

          {/* nameplate on hover */}
          <motion.span
            variants={{ hover: { y: 0, opacity: 1 } }}
            initial={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 bg-wi-orange px-4 py-2.5 font-wi-mono text-[10.5px] uppercase tracking-[0.1em] text-wi-graphite"
          >
            View Case Study
            <ArrowUpRight size={13} strokeWidth={2} />
          </motion.span>

          <span className="absolute left-5 top-5 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-stone-paper/60">
            Project {project.num} — {project.tag}
          </span>
        </div>

        {/* oversized name breaking the frame */}
        <h3
          className={`proj-name relative z-10 -mt-7 font-wi-display text-[clamp(2.6rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.9] text-wi-stone-paper sm:-mt-10 ${
            first ? "" : "sm:text-right"
          }`}
        >
          {project.name}
        </h3>
        <p
          className={`mt-3 max-w-[44ch] font-wi-body text-[14px] leading-relaxed text-wi-stone-paper/65 ${
            first ? "" : "sm:ml-auto sm:text-right"
          }`}
        >
          {project.desc}
        </p>
      </motion.a>
    </div>
  );
}

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".proj-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 10% 14% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 78%" },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".proj-name").forEach((name) => {
        gsap.fromTo(
          name,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: name, start: "top 92%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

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
        <div className="mb-20 sm:mb-28">
          <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            Selected Work
          </p>
          <h2 className="max-w-[14ch] font-wi-display text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.92]">
            Two builds, start to finish.
          </h2>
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
