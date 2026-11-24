"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  Factory,
  Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Industry = {
  icon: LucideIcon;
  name: string;
  desc: string;
  image: string;
  alt: string;
};

const INDUSTRIES: Industry[] = [
  {
    icon: Landmark,
    name: "Financial Services",
    desc: "Client portals, document-heavy underwriting systems, and fraud detection that used to take analysts days.",
    image: "/images/ind-financial.jpg",
    alt: "Geometric facade of a modern financial building",
  },
  {
    icon: HeartPulse,
    name: "Healthcare & Life Sciences",
    desc: "Patient portals, clinical documentation systems, and prior-authorization workflows — built to the sector's compliance bar.",
    image: "/images/ind-healthcare.jpg",
    alt: "Laboratory samples being pipetted into test tubes",
  },
  {
    icon: ShoppingBag,
    name: "Retail & E-commerce",
    desc: "E-commerce platforms, demand forecasting, and customer service automation that scale with traffic, not headcount.",
    image: "/images/ind-retail.jpg",
    alt: "Multi-level retail atrium under a glass roof",
  },
  {
    icon: Truck,
    name: "Logistics & Supply Chain",
    desc: "Tracking dashboards, route optimization, and system integrations before a delay becomes a customer complaint.",
    image: "/images/ind-logistics.jpg",
    alt: "Container ship loaded with cargo at golden hour",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    desc: "Enterprise systems, predictive maintenance, and the integrations connecting the plant floor to the business.",
    image: "/images/ind-manufacturing.jpg",
    alt: "Automated packing machinery on a factory floor",
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    desc: "Client platforms, proposal automation, and knowledge systems that make every consultant as sharp as your best one.",
    image: "/images/ind-professional.jpg",
    alt: "Consulting team reviewing charts around a table",
  },
];

export default function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="industries"
      className="wi-noise relative bg-wi-stone-paper px-6 py-28 text-wi-graphite sm:px-10 sm:py-40"
    >

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-16 flex flex-col gap-6 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
              <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
              Industries
            </p>
            <h2 className="max-w-[16ch] font-wi-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.92]">
              Built for your sector's constraints.
            </h2>
          </div>
          <p className="max-w-[34ch] font-wi-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-wi-steel">
            Select a panel — where technology tends to pay off first, by sector
          </p>
        </div>

        {/* desktop: expanding machine panels with sector film */}
        <div className="hidden overflow-hidden border border-wi-graphite/25 sm:flex sm:h-[460px]">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            const isActive = i === active;
            return (
              <motion.button
                key={industry.name}
                type="button"
                layout
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                className={`relative flex h-full flex-col justify-between overflow-hidden border-r border-wi-graphite/25 p-6 text-left last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wi-orange ${
                  isActive ? "flex-[2.6]" : "flex-1 bg-wi-stone-paper"
                }`}
                style={{ minWidth: isActive ? "260px" : "64px" }}
              >
                {/* sector photograph — active panel only */}
                <motion.div
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.45, delay: isActive ? 0.12 : 0 }}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                >
                  <img
                    src={industry.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover saturate-[0.82]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(0deg, rgba(21,19,15,0.88) 0%, rgba(21,19,15,0.35) 55%, rgba(21,19,15,0.3) 100%)",
                    }}
                  />
                </motion.div>

                <div className="relative flex items-center justify-between">
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className={`shrink-0 transition-colors duration-300 ${
                      isActive ? "text-wi-orange" : "text-wi-steel"
                    }`}
                  />
                  <span
                    className={`font-wi-mono text-[9.5px] transition-colors duration-300 ${
                      isActive ? "text-wi-stone-paper/70" : "text-wi-steel"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>

                <motion.div
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 flex items-end justify-center pb-6"
                >
                  <span
                    className="font-wi-mono text-[10.5px] uppercase tracking-[0.14em] text-wi-steel"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {industry.name}
                  </span>
                </motion.div>

                <motion.div
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.3, delay: isActive ? 0.2 : 0 }}
                  className="relative"
                >
                  <h3 className="mb-2.5 font-wi-display text-xl font-extrabold uppercase leading-tight text-wi-stone-paper">
                    {industry.name}
                  </h3>
                  <p className="max-w-[36ch] font-wi-body text-[13.5px] leading-relaxed text-wi-stone-paper/80">
                    {industry.desc}
                  </p>
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {/* mobile: accordion with sector film */}
        <div className="flex flex-col overflow-hidden border border-wi-graphite/25 sm:hidden">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            const isActive = i === active;
            return (
              <div key={industry.name} className="border-b border-wi-graphite/25 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setActive(isActive ? -1 : i)}
                  className="flex w-full items-center gap-3 bg-wi-stone-paper px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wi-orange"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className={isActive ? "text-wi-orange" : "text-wi-steel"}
                  />
                  <span className="font-wi-display text-[15px] font-extrabold uppercase">
                    {industry.name}
                  </span>
                  <span className="ml-auto font-wi-mono text-[9.5px] text-wi-steel">0{i + 1}</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isActive ? "auto" : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={industry.image}
                      alt={industry.alt}
                      loading="lazy"
                      className="h-36 w-full object-cover saturate-[0.82]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(0deg, rgba(21,19,15,0.45), transparent 60%)" }}
                    />
                  </div>
                  <p className="bg-wi-stone px-5 py-4 font-wi-body text-[13.5px] leading-relaxed text-wi-graphite/70">
                    {industry.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
