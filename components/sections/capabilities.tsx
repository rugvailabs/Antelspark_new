"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Capability = {
  num: string;
  title: string;
  tag: string;
  desc: string;
  spec: string;
  indent: string;
};

const CAPABILITIES: Capability[] = [
  {
    num: "01",
    title: "Website Development",
    tag: "Web",
    desc: "Fast, modern, search-ready websites and storefronts that convert visitors into customers — built to scale as your traffic does.",
    spec: "MARKETING SITES · E-COMMERCE · CMS",
    indent: "sm:ml-0",
  },
  {
    num: "02",
    title: "Software & Application Development",
    tag: "Product",
    desc: "Custom web and mobile applications engineered for real users — from first prototype to a platform your team can keep shipping.",
    spec: "WEB APPS · MOBILE · APIS",
    indent: "sm:ml-[9%]",
  },
  {
    num: "03",
    title: "IT & Enterprise Solutions",
    tag: "Enterprise",
    desc: "Architecture, integrations, and infrastructure that hold up as you grow — the unglamorous work that keeps everything else running.",
    spec: "ARCHITECTURE · INTEGRATIONS · CLOUD",
    indent: "sm:ml-[4%]",
  },
  {
    num: "04",
    title: "AI & Intelligent Automation",
    tag: "AI",
    desc: "Practical AI and automation that remove real busywork — agents, workflows, and models built for your data, not a generic demo.",
    spec: "AGENTS · WORKFLOWS · ML",
    indent: "sm:ml-[13%]",
  },
  {
    num: "05",
    title: "Digital Marketing & Growth",
    tag: "Growth",
    desc: "SEO, campaigns, and analytics that compound — built to bring the right people to what we just built you.",
    spec: "SEO · CAMPAIGNS · ANALYTICS",
    indent: "sm:ml-[2%]",
  },
  {
    num: "06",
    title: "Technology Consulting",
    tag: "Strategy",
    desc: "Honest advice on the decisions that are expensive to get wrong — audits, roadmaps, and a second opinion when you need one.",
    spec: "AUDITS · ROADMAPS · ADVISORY",
    indent: "sm:ml-[7%]",
  },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number>(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".cap-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: line, start: "top 88%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".cap-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (i % 3) * 0.06,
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
      id="capabilities"
      ref={sectionRef}
      className="wi-noise relative z-10 -mt-6 rounded-t-[28px] bg-wi-stone-paper px-6 py-24 text-wi-graphite shadow-[0_-30px_60px_rgba(21,19,15,0.45)] sm:px-10 sm:py-36"
    >

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-14 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-10">
        {/* sticky editorial masthead */}
        <div className="sm:sticky sm:top-28 sm:self-start">
          <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            What We Do
          </p>
          <h2 className="font-wi-display text-[clamp(2.6rem,5.4vw,4.8rem)] font-extrabold uppercase leading-[0.9]">
            Six ways
            <br />
            we build.
          </h2>
          <p className="mt-6 max-w-[34ch] font-wi-body text-[15px] leading-relaxed text-wi-graphite/70">
            Most firms hand you a strategy deck or a dev team — rarely both,
            and rarely held to the same outcome. We stay in the room from
            first idea to a system that's live, and keep working once it is.
          </p>

          {/* field photo — discovery in progress */}
          <figure className="mt-10 hidden max-w-[320px] sm:block">
            <div className="overflow-hidden border border-wi-graphite/20">
              <img
                src="/images/capability-blueprints.jpg"
                alt="Engineers marking up structural drawings during a discovery session"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-[60%_40%] saturate-[0.82]"
              />
            </div>
            <figcaption className="mt-2.5 font-wi-mono text-[9.5px] uppercase tracking-[0.14em] text-wi-steel">
              Fig. 00 — Discovery, on paper first
            </figcaption>
          </figure>

          <p className="mt-8 hidden font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel sm:block">
            INDEX — SELECT A LINE ITEM
          </p>
        </div>

        {/* the index */}
        <div>
          {CAPABILITIES.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.num} className={`cap-row relative ${item.indent}`}>
                <span className="cap-line absolute left-0 top-0 h-px w-full origin-left bg-wi-graphite/25" />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-baseline gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange sm:gap-7 sm:py-7"
                >
                  <span className="font-wi-mono text-xs text-wi-orange">{item.num}</span>
                  <span className="font-wi-display text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold uppercase leading-none transition-transform duration-200 ease-out group-hover:translate-x-2">
                    {item.title}
                  </span>
                  <span className="ml-auto hidden shrink-0 font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel md:block">
                    {item.tag}
                  </span>
                  <Plus
                    size={16}
                    strokeWidth={2}
                    className={`shrink-0 self-center text-wi-steel transition-transform duration-300 ${isOpen ? "rotate-45 text-wi-orange" : "group-hover:text-wi-orange"}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-4 pb-8 pl-9 pr-4 sm:flex-row sm:items-end sm:justify-between sm:gap-12 sm:pl-[52px]">
                        <p className="max-w-[46ch] font-wi-body text-[14.5px] leading-relaxed text-wi-graphite/75">
                          {item.desc}
                        </p>
                        <p className="shrink-0 font-wi-mono text-[10px] uppercase tracking-[0.14em] text-wi-olive">
                          {item.spec}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <span className="block h-px w-full bg-wi-graphite/25" />
        </div>
      </div>
    </section>
  );
}
