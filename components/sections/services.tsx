"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Code2, BrainCircuit, PenTool, Building2, Repeat2, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  num: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  sub: string[];
};

const SERVICES: Service[] = [
  {
    num: "01",
    icon: Code2,
    title: "Development",
    desc: "Product engineering from first commit to launch — built to be maintained, not just shipped.",
    sub: [
      "Custom Software Development",
      "Website Development",
      "E-commerce Development",
      "Mobile App Development",
    ],
  },
  {
    num: "02",
    icon: BrainCircuit,
    title: "AI & Technology",
    desc: "Models, agents, and the data infrastructure underneath — engineered for production, not demos.",
    sub: [
      "AI & Machine Learning",
      "AI Automation",
      "Data Engineering & Analytics",
      "Cloud & DevOps",
    ],
  },
  {
    num: "03",
    icon: PenTool,
    title: "Digital & Design",
    desc: "Identity, interface, and reach — the craft that makes serious engineering look like it.",
    sub: [
      "Digital Marketing & SEO",
      "UI/UX Design",
      "Branding & Identity",
      "Social Media Marketing",
    ],
  },
  {
    num: "04",
    icon: Building2,
    title: "Business Solutions",
    desc: "The long game: modernisation, stewardship, and honest advice — whatever you're already running.",
    sub: [
      "Enterprise Solutions",
      "IT Consulting",
      "Technology Maintenance",
      "Technical Support",
      "Forward Deployment Engineering",
    ],
  },
  {
    num: "05",
    icon: Server,
    title: "Enterprise & Managed",
    desc: "BI platforms, IT operations, integration, and the skilled people to run them — kept reliable, day after day.",
    sub: [
      "BI & Reporting Platform Services",
      "Managed IT Services",
      "Enterprise Integration",
      "Resource Augmentation",
    ],
  },
];

/* machined plate: top-right corner cut at 45° */
const PLATE_CLIP = "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)";

function FlipCard({ service, index }: { service: Service; index: number }) {
  // hover previews the back (desktop); a tap/click pins it until tapped again —
  // this prevents a tap's synthetic mouseleave from immediately un-flipping it.
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const isFlipped = hovered || pinned;
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/*
        Hover zone: a STATIC box (never transformed) that owns pointer events.
        The rotating plate lives inside it. Binding hover to the plate itself
        is what causes "shaking" — as the plate foreshortens mid-rotation its
        painted hit-area shrinks, the cursor falls off it, it flips back, the
        cursor lands on it again, it flips forward... an oscillation loop.
        Keeping the hover target's box perfectly static eliminates that.
      */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${service.title} — flip for sub-services`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setPinned((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPinned((v) => !v);
          }
        }}
        className="relative h-[420px] w-full cursor-pointer focus-visible:outline-none"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            WebkitTransformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {/* ===== front ===== */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-wi-graphite p-7"
            style={{
              clipPath: PLATE_CLIP,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(0.01px)",
            }}
          >
            {/* corner cut highlight */}
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-[31px] w-px origin-top-right rotate-45 bg-wi-orange"
            />

            <div className="flex items-start justify-between">
              <Icon size={26} strokeWidth={1.5} className="text-wi-orange" />
              <span className="font-wi-mono text-[11px] text-wi-steel-line/60">{service.num}</span>
            </div>

            <div>
              <h3 className="font-wi-display text-[1.65rem] font-extrabold uppercase leading-[0.95] text-wi-stone-paper">
                {service.title}
              </h3>
              <p className="mt-3 font-wi-body text-[13.5px] leading-relaxed text-wi-stone-paper/65">
                {service.desc}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-wi-steel/40 pt-4">
              <span className="font-wi-mono text-[9.5px] uppercase tracking-[0.16em] text-wi-steel-line/60">
                {service.sub.length} sub-services
              </span>
              <Repeat2 size={14} strokeWidth={1.75} className="text-wi-orange" />
            </div>
          </div>

          {/* ===== back ===== */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-wi-orange p-7"
            style={{
              clipPath: PLATE_CLIP,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(0.01px)",
            }}
          >
            <div className="flex items-start justify-between">
              <p className="font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-graphite/70">
                {service.title} — Scope
              </p>
              <span className="font-wi-mono text-[11px] text-wi-graphite/50">{service.num}</span>
            </div>

            <ul className="flex flex-col gap-4">
              {service.sub.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-wi-graphite/15 pb-3.5 last:border-b-0">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-wi-graphite" />
                  <span className="font-wi-display text-[15.5px] font-bold uppercase leading-tight text-wi-graphite">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="font-wi-mono text-[9.5px] uppercase tracking-[0.16em] text-wi-graphite/60">
              Full scope in Services menu ↑
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="wi-noise relative bg-wi-stone-paper px-6 pb-28 pt-4 text-wi-graphite sm:px-10 sm:pb-36"
    >
      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-14 flex flex-col gap-6 border-t border-wi-graphite/20 pt-20 sm:mb-16 sm:flex-row sm:items-end sm:justify-between sm:pt-24">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              Services
            </p>
            <h2 className="max-w-[16ch] font-wi-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.92]">
              Five disciplines. One shop.
            </h2>
          </div>
          <p className="max-w-[30ch] font-wi-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-wi-steel">
            Hover a plate to flip it — tap on mobile
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {SERVICES.map((service, i) => (
            <FlipCard key={service.num} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
