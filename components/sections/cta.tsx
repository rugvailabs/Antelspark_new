"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTA() {
  return (
    <section
      id="contact"
      className="wi-noise relative overflow-hidden bg-wi-orange px-6 py-28 text-wi-graphite sm:px-10 sm:py-40"
    >
      {/* oversized ghost ring — a flywheel leaving the frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[520px] w-[520px] rounded-full border-[40px] border-wi-graphite/10 sm:-right-32"
      />

      <div className="relative mx-auto max-w-[1320px]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease }}
          className="mb-6 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em]"
        >
          <span className="inline-block h-1.5 w-1.5 bg-wi-graphite" />
          Start the Conversation
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.08, ease }}
          className="max-w-[12ch] font-wi-display text-[clamp(3rem,8.5vw,7.5rem)] font-extrabold uppercase leading-[0.88]"
        >
          Let's build your mechanism.
        </motion.h2>

        <div className="mt-12 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.18, ease }}
            className="max-w-[44ch] font-wi-body text-[15.5px] leading-relaxed text-wi-graphite/80"
          >
            Book a consultation — no slide deck, just a real conversation about
            what you're trying to solve and whether we're the right team to
            solve it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.26, ease }}
            className="flex flex-col items-start gap-4 sm:items-end"
          >
            <a
              href="mailto:hello@antelspark.com"
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-wi-graphite px-8 py-4 font-wi-mono text-[12.5px] font-medium uppercase tracking-[0.08em] text-wi-stone-paper transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-graphite focus-visible:ring-offset-2 focus-visible:ring-offset-wi-orange"
            >
              Book a Consultation
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </a>
            <a
              href="mailto:hello@antelspark.com"
              className="font-wi-mono text-[11px] uppercase tracking-[0.12em] text-wi-graphite/70 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-graphite"
            >
              hello@antelspark.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
