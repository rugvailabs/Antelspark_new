"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useScroll, useTransform } from "motion/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GRAPHITE = "#3a362f";
const ORANGE = "#b9502b";

type Solution = {
  num: string;
  tag: string;
  title: string;
  desc: string;
};

const SOLUTIONS: Solution[] = [
  {
    num: "01",
    tag: "Conversational & Agentic AI",
    title: "Agents that finish the task, not just answer the question.",
    desc: "Assistants and autonomous agents that handle real multi-step work inside your systems — not a chatbot bolted onto a FAQ page.",
  },
  {
    num: "02",
    tag: "Retrieval & Knowledge",
    title: "Grounded in your business, not the open internet.",
    desc: "Every answer traced back to your documents, codebase, or product data — with citations your team can verify.",
  },
  {
    num: "03",
    tag: "Predictive & Forecasting",
    title: "Models that plug into decisions your team already makes.",
    desc: "Demand, churn, and risk forecasts delivered where the decision happens — not in a dashboard nobody opens.",
  },
  {
    num: "04",
    tag: "Document & Vision",
    title: "Extraction and verification at operations speed.",
    desc: "Invoices, claims, contracts, and inspection images — classified and checked at the volume your operations actually run.",
  },
];

/* --- minimal engineering-drawing schematics, graphite on stone --- */

function AgenticDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <line className="sol-draw" x1="38" y1="26" x2="38" y2="124" stroke={GRAPHITE} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray={98} />
      {[26, 72, 118].map((y, i) => (
        <g key={y} className="sol-pop">
          <circle cx="38" cy={y} r="4.5" fill={i === 2 ? ORANGE : "none"} stroke={i === 2 ? ORANGE : GRAPHITE} strokeWidth={1.5} />
          <rect x="54" y={y - 11} width={[112, 140, 86][i]} height="22" rx="3" fill={i === 2 ? ORANGE : "none"} fillOpacity={i === 2 ? 0.15 : 1} stroke={i === 2 ? ORANGE : GRAPHITE} strokeOpacity={i === 2 ? 0.7 : 0.35} strokeWidth={1.25} />
        </g>
      ))}
    </svg>
  );
}

function RetrievalDiagram() {
  const docs = [22, 60, 98];
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      {docs.map((y) => (
        <rect key={y} className="sol-pop" x="20" y={y} width="42" height="30" rx="3" fill="none" stroke={GRAPHITE} strokeOpacity={0.4} strokeWidth={1.25} />
      ))}
      {docs.map((y) => (
        <line key={y} className="sol-draw" x1="62" y1={y + 15} x2="148" y2="75" stroke={ORANGE} strokeWidth={1.25} strokeDasharray={110} strokeOpacity={0.6} />
      ))}
      <circle className="sol-pop" cx="166" cy="75" r="20" fill="none" stroke={GRAPHITE} strokeWidth={1.5} />
      <circle className="sol-pop" cx="166" cy="75" r="4" fill={ORANGE} />
    </svg>
  );
}

function ForecastDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <polyline className="sol-draw" points="18,116 54,90 90,100 126,58 158,64" fill="none" stroke={GRAPHITE} strokeWidth={1.75} strokeDasharray={220} />
      <polyline points="158,64 202,34" fill="none" stroke={ORANGE} strokeOpacity={0.7} strokeDasharray="4 5" strokeWidth={1.5} />
      {[[18, 116], [54, 90], [90, 100], [126, 58], [158, 64]].map(([cx, cy]) => (
        <circle key={`${cx}`} className="sol-pop" cx={cx} cy={cy} r="3.5" fill={GRAPHITE} />
      ))}
      <circle className="sol-pop" cx="202" cy="34" r="4.5" fill={ORANGE} />
    </svg>
  );
}

function VisionDiagram() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      <rect x="38" y="16" width="144" height="118" rx="5" fill="none" stroke={GRAPHITE} strokeOpacity={0.3} strokeWidth={1.25} />
      {[
        [52, 30, 58, 10],
        [52, 50, 100, 8],
        [52, 74, 50, 32],
        [114, 74, 42, 32],
        [52, 114, 66, 8],
      ].map(([x, y, w, h], i) => (
        <rect key={i} className="sol-pop" x={x} y={y} width={w} height={h} rx="2" fill="none" stroke={i === 2 ? ORANGE : GRAPHITE} strokeOpacity={i === 2 ? 0.9 : 0.5} strokeWidth={1.4} />
      ))}
    </svg>
  );
}

const DIAGRAMS = [AgenticDiagram, RetrievalDiagram, ForecastDiagram, VisionDiagram];

function SolutionBlock({ solution, index }: { solution: Solution; index: number }) {
  const blockRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ["start end", "end start"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], ["14%", "-18%"]);
  const Diagram = DIAGRAMS[index];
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

export default function Solutions() {
  const sectionRef = useRef<HTMLElement>(null);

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
    { scope: sectionRef },
  );

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-stone-paper px-6 py-28 text-wi-graphite sm:px-10 sm:py-40"
    >

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-24 sm:mb-32">
          <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            AI & Technology Solutions
          </p>
          <h2 className="max-w-[16ch] font-wi-display text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.92]">
            Four problems we solve more than any other.
          </h2>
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
