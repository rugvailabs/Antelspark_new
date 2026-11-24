"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Full-bleed cinematic interruption — real photography with scroll parallax.
 * Sits between the engagement story and the ecosystem band.
 */
export default function Floor() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const captionY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[70svh] min-h-[420px] overflow-hidden bg-wi-graphite"
    >
      <motion.div style={{ y: imageY }} className="absolute -inset-y-[14%] inset-x-0">
        <img
          src="/images/floor-hall.jpg"
          alt="Industrial hall with orange gantry cranes in shafts of daylight"
          loading="lazy"
          className="h-full w-full object-cover object-center saturate-[0.82]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(21,19,15,0.75) 0%, rgba(21,19,15,0.15) 35%, rgba(21,19,15,0.35) 100%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: captionY }}
        className="absolute bottom-14 left-6 right-6 sm:left-10"
      >
        <p className="mb-3 font-wi-mono text-[10.5px] uppercase tracking-[0.2em] text-wi-sand">
          The Floor
        </p>
        <p className="max-w-[22ch] font-wi-display text-[clamp(1.8rem,4.4vw,3.6rem)] font-extrabold uppercase leading-[0.94] text-wi-stone-paper">
          Where systems get built, not demoed.
        </p>
      </motion.div>
    </section>
  );
}
