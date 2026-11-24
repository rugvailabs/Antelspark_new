"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Code2, BrainCircuit, PenTool, Building2, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Discipline = {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
  sub?: { label: string; href: string }[];
};

const DISCIPLINES: Discipline[] = [
  {
    icon: Code2,
    title: "Development",
    desc: "Product engineering from first commit to launch — built to be maintained, not just shipped.",
    href: "/#services",
    sub: [
      { label: "Custom Software", href: "/services/custom-software-development" },
      { label: "Websites", href: "/services/website-development" },
      { label: "E-commerce", href: "/services/ecommerce-development" },
      { label: "Mobile Apps", href: "/services/mobile-app-development" },
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Technology",
    desc: "Models, agents, and the data infrastructure underneath — engineered for production, not demos.",
    href: "/solutions",
  },
  {
    icon: PenTool,
    title: "Digital & Design",
    desc: "Identity, interface, and reach — the craft that makes serious engineering look like it.",
    href: "/#services",
  },
  {
    icon: Building2,
    title: "Business Solutions",
    desc: "The long game: modernisation, stewardship, and honest advice — whatever you're already running.",
    href: "/#services",
  },
];

const STEPS = [
  {
    index: "01",
    title: "Discover",
    desc: "We map the process, the data, and the constraint that's actually slowing you down — before any code gets written.",
  },
  {
    index: "02",
    title: "Design",
    desc: "Architecture, UX, and technical approach get decided together, so the system is buildable, not just demoable.",
  },
  {
    index: "03",
    title: "Build",
    desc: "Shipped in increments you can see running, not a single reveal six months in.",
  },
  {
    index: "04",
    title: "Operate",
    desc: "Monitoring, iteration, and support once it's live — the system is only as good as what happens after launch.",
  },
];

export default function AboutContent() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".disc-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".how-step").forEach((step, i) => {
        gsap.fromTo(
          step,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 92%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef}>
      {/* ===== thesis — the editorial pull-quote ===== */}
      <section className="wi-noise relative bg-wi-stone-paper px-6 py-24 text-wi-graphite sm:px-10 sm:py-32">
        <div className="relative mx-auto max-w-[1100px]">
          <p className="mb-8 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            Why Antelspark Exists
          </p>
          <p className="max-w-[26ch] font-wi-display text-[clamp(2.2rem,5.2vw,4.4rem)] font-extrabold uppercase leading-[0.98]">
            Most firms hand you a strategy deck or a dev team — rarely both.
          </p>
          <p className="mt-8 max-w-[62ch] font-wi-body text-[16px] leading-relaxed text-wi-graphite/70">
            Antelspark stays in the room from first idea to a system that&rsquo;s
            live, and keeps working once it is. Technology and digital
            solutions, from first idea to launch and growth — strategy,
            engineering, and operation under one accountable team, instead of
            a hand-off between vendors.
          </p>
        </div>
      </section>

      {/* ===== what we do — four disciplines ===== */}
      <section id="what-we-do" className="wi-noise relative bg-wi-stone-paper px-6 pb-24 pt-4 text-wi-graphite sm:px-10 sm:pb-36">
        <div className="relative mx-auto max-w-[1320px]">
          <div className="mb-14 border-t border-wi-graphite/20 pt-16 sm:mb-16 sm:pt-20">
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              What We Do
            </p>
            <h2 className="max-w-[18ch] font-wi-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.92]">
              Four disciplines. One shop.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {DISCIPLINES.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="disc-card flex flex-col gap-5 border border-wi-graphite/20 bg-wi-stone p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={26} strokeWidth={1.5} className="text-wi-orange" />
                    <a
                      href={d.href}
                      className="group inline-flex items-center gap-1.5 font-wi-mono text-[10.5px] uppercase tracking-[0.1em] text-wi-steel transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
                    >
                      Explore
                      <ArrowUpRight size={13} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                  <div>
                    <h3 className="font-wi-display text-2xl font-extrabold uppercase leading-[0.95]">
                      {d.title}
                    </h3>
                    <p className="mt-3 max-w-[42ch] font-wi-body text-[14.5px] leading-relaxed text-wi-graphite/70">
                      {d.desc}
                    </p>
                  </div>
                  {d.sub ? (
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-wi-graphite/15 pt-5">
                      {d.sub.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          className="rounded-[3px] border border-wi-graphite/25 px-3 py-1.5 font-wi-mono text-[10px] uppercase tracking-[0.08em] text-wi-graphite/75 transition-colors hover:border-wi-orange hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== how we work — the four-stage approach ===== */}
      <section id="how-we-work" className="wi-noise relative bg-wi-graphite px-6 py-24 text-wi-stone-paper sm:px-10 sm:py-32">
        <div className="relative mx-auto max-w-[1320px]">
          <div className="mb-14 sm:mb-20">
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              How We Work
            </p>
            <h2 className="max-w-[20ch] font-wi-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.92]">
              The same approach, every engagement.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-6">
            {STEPS.map((step) => (
              <div key={step.index} className="how-step border-t border-wi-steel/30 pt-6">
                <span className="font-wi-display text-4xl font-extrabold text-wi-sand">
                  {step.index}
                </span>
                <h3 className="mt-3 font-wi-display text-2xl font-extrabold uppercase">
                  {step.title}
                </h3>
                <p className="mt-3 font-wi-body text-[14px] leading-relaxed text-wi-stone-paper/70">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
