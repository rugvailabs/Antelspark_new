"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type FAQ = { q: string; a: string };

type FAQSectionProps = {
  eyebrow?: string;
  title?: string;
  faqs: FAQ[];
  tone?: "stone" | "graphite";
};

/** Accordion FAQ list — the Capabilities index pattern, reused for Q&A. */
export default function FAQSection({
  eyebrow = "FAQ",
  title = "Questions, answered.",
  faqs,
  tone = "stone",
}: FAQSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number>(-1);
  const isStone = tone === "stone";

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".faq-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: (i % 6) * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 92%" },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  if (!faqs.length) return null;

  return (
    <section
      ref={sectionRef}
      className={`wi-noise relative px-6 py-20 sm:px-10 sm:py-28 ${
        isStone ? "bg-wi-stone-paper text-wi-graphite" : "bg-wi-graphite text-wi-stone-paper"
      }`}
    >
      <div className="relative mx-auto max-w-[920px]">
        <p
          className={`mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] ${
            isStone ? "text-wi-orange" : "text-wi-sand"
          }`}
        >
          <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
          {eyebrow}
        </p>
        <h2 className="mb-12 max-w-[20ch] font-wi-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold uppercase leading-[0.94] sm:mb-16">
          {title}
        </h2>

        <div>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="faq-row relative">
                <span
                  className={`block h-px w-full ${isStone ? "bg-wi-graphite/25" : "bg-wi-steel/30"}`}
                />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange sm:gap-7"
                >
                  <span
                    className={`mt-1 font-wi-display text-lg font-bold leading-snug transition-transform duration-200 ease-out group-hover:translate-x-1.5 sm:text-xl ${
                      isStone ? "text-wi-graphite" : "text-wi-stone-paper"
                    }`}
                  >
                    {item.q}
                  </span>
                  <Plus
                    size={16}
                    strokeWidth={2}
                    className={`ml-auto mt-1 shrink-0 self-start transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-wi-orange" : `${isStone ? "text-wi-steel" : "text-wi-steel-line"} group-hover:text-wi-orange`
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`max-w-[68ch] pb-7 pr-9 font-wi-body text-[14.5px] leading-relaxed sm:pl-[3.4rem] ${
                          isStone ? "text-wi-graphite/70" : "text-wi-stone-paper/70"
                        }`}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <span className={`block h-px w-full ${isStone ? "bg-wi-graphite/25" : "bg-wi-steel/30"}`} />
        </div>
      </div>
    </section>
  );
}
