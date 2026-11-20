"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FEATURED = {
  tag: "AI Strategy",
  title: "Why most AI pilots never reach production.",
  dek: "The gap between a working demo and a system your team trusts isn't a model problem — it's an integration and ownership problem.",
};

const MORE = [
  {
    num: "02",
    tag: "Machine Learning",
    title: "Fine-tuning vs. retrieval: how to actually choose.",
  },
  {
    num: "03",
    tag: "Automation",
    title: "What a good AI agent handoff looks like.",
  },
  {
    num: "04",
    tag: "Engineering",
    title: "The real cost of a rushed automation rollout.",
  },
];

export default function Insights() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".ins-featured",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ins-featured", start: "top 85%" },
        },
      );
      gsap.utils.toArray<HTMLElement>(".ins-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.08,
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
      id="insights"
      ref={sectionRef}
      className="wi-noise relative overflow-hidden bg-wi-graphite px-6 py-28 text-wi-stone-paper sm:px-10 sm:py-40"
    >

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-16 flex items-end justify-between sm:mb-24">
          <p className="flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            Perspectives
          </p>
          <a
            href="#insights"
            className="group inline-flex items-center gap-1.5 font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-steel-line/70 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
          >
            All Articles
            <ArrowUpRight
              size={13}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          {/* featured — pure typography, no card */}
          <a href="#insights" className="ins-featured group block lg:col-span-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange">
            <p className="mb-4 font-wi-mono text-[11px] uppercase tracking-[0.18em] text-wi-orange">
              Featured — {FEATURED.tag}
            </p>
            <h3 className="font-wi-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-extrabold uppercase leading-[0.95] transition-colors duration-200 group-hover:text-wi-sand">
              {FEATURED.title}
            </h3>
            <p className="mt-6 max-w-[52ch] font-wi-body text-[15px] leading-relaxed text-wi-stone-paper/65">
              {FEATURED.dek}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.1em] text-wi-stone-paper transition-colors group-hover:text-wi-orange">
              Read the piece
              <ArrowRight size={14} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </a>

          {/* index — hairline rows, offset downward */}
          <div className="lg:col-span-5 lg:mt-20">
            {MORE.map((article) => (
              <a
                key={article.num}
                href="#insights"
                className="ins-row group flex items-baseline gap-5 border-t border-wi-steel/30 py-6 transition-colors last:border-b last:border-wi-steel/30 hover:bg-wi-stone-paper/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
              >
                <span className="font-wi-mono text-[11px] text-wi-orange">{article.num}</span>
                <span>
                  <span className="block font-wi-display text-lg font-extrabold uppercase leading-snug transition-transform duration-200 group-hover:translate-x-1.5 sm:text-xl">
                    {article.title}
                  </span>
                  <span className="mt-1.5 block font-wi-mono text-[10px] uppercase tracking-[0.14em] text-wi-steel-line/60">
                    {article.tag}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={2}
                  className="ml-auto shrink-0 self-center text-wi-steel transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-wi-orange"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
