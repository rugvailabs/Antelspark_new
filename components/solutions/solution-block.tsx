"use client";

import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Solution } from "./solutions-data";
import { DIAGRAMS } from "./solutions-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll-triggered schematic draw-on for every `.sol-plate` within scope. Shared by the homepage Solutions section and the /solutions page. */
export function useSolutionPlatesReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".sol-plate").forEach((plate) => {
        const draws = Array.from(plate.querySelectorAll(".sol-draw"));
        const pops = Array.from(plate.querySelectorAll(".sol-pop"));
        const tl = gsap.timeline({
          scrollTrigger: { trigger: plate, start: "top 82%" },
        });
        if (draws.length) {
          tl.fromTo(
            draws,
            { strokeDashoffset: (i, t) => Number((t as Element).getAttribute("stroke-dasharray")) || 120 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.out", stagger: 0.1 },
            0,
          );
        }
        if (pops.length) {
          tl.fromTo(
            pops,
            { opacity: 0, scale: 0.6, transformOrigin: "center" },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: "back.out(2)" },
            0.25,
          );
        }
      });
    },
    { scope },
  );
}

export function SolutionBlock({ solution, index }: { solution: Solution; index: number }) {
  const blockRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ["start end", "end start"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], ["14%", "-18%"]);
  const Diagram = DIAGRAMS[index % DIAGRAMS.length];
  const even = index % 2 === 0;

  return (
    <div
      ref={blockRef}
      className={`relative ${even ? "sm:mr-[14%] sm:self-start" : "sm:ml-[14%] sm:self-end"} w-full sm:w-[72%]`}
    >
      {/* parallax ghost numeral — overlaps the neighbouring block */}
      <motion.span
        aria-hidden="true"
        style={{ y: ghostY }}
        className={`pointer-events-none absolute -top-20 ${even ? "-left-4 sm:-left-16" : "-right-4 sm:-right-10"} select-none font-wi-display text-[clamp(8rem,18vw,15rem)] font-extrabold leading-none text-wi-sand/50`}
      >
        {solution.num}
      </motion.span>

      <div className={`relative flex flex-col gap-8 sm:flex-row sm:items-start ${even ? "" : "sm:flex-row-reverse"}`}>
        <div className="relative max-w-[32rem] pt-10">
          <p className="mb-3 font-wi-mono text-[11px] uppercase tracking-[0.18em] text-wi-orange">
            {solution.tag}
          </p>
          <h3 className="font-wi-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold uppercase leading-[0.98] text-wi-graphite">
            {solution.title}
          </h3>
          <p className="mt-4 max-w-[44ch] font-wi-body text-[14.5px] leading-relaxed text-wi-graphite/70">
            {solution.desc}
          </p>
        </div>

        <div
          className={`sol-plate relative w-[260px] shrink-0 border border-wi-steel-line bg-wi-stone p-5 shadow-[0_18px_40px_-20px_rgba(33,31,28,0.45)] ${
            even ? "sm:-mt-6 sm:rotate-[1.6deg]" : "sm:mt-10 sm:rotate-[-1.8deg]"
          }`}
        >
          <p className="mb-2 font-wi-mono text-[9px] uppercase tracking-[0.14em] text-wi-steel">
            FIG. {solution.num} — SCHEMATIC
          </p>
          <div className="aspect-[22/15]">
            <Diagram />
          </div>
        </div>
      </div>
    </div>
  );
}

