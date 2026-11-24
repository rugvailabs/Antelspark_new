"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

type PageHeroProps = {
  crumb: string | { label: string; href?: string }[];
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

/** Graphite masthead used at the top of every inner page — the hero's quieter sibling. */
export default function PageHero({ crumb, eyebrow, title, description, children }: PageHeroProps) {
  const trail = typeof crumb === "string" ? [{ label: crumb }] : crumb;

  return (
    <section className="wi-noise relative overflow-hidden bg-wi-graphite px-6 pb-20 pt-36 text-wi-stone-paper sm:px-10 sm:pb-28 sm:pt-44">
      <div className="relative mx-auto max-w-[1320px]">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 flex items-center gap-2 font-wi-mono text-[10.5px] uppercase tracking-[0.14em] text-wi-steel-line/60"
        >
          <a href="/" className="transition-colors hover:text-wi-orange">
            Antelspark
          </a>
          {trail.map((segment, i) => {
            const isLast = i === trail.length - 1;
            return (
              <span key={segment.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {segment.href && !isLast ? (
                  <a href={segment.href} className="transition-colors hover:text-wi-orange">
                    {segment.label}
                  </a>
                ) : (
                  <span className={isLast ? "text-wi-sand" : undefined}>{segment.label}</span>
                )}
              </span>
            );
          })}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange"
        >
          <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease }}
          className="max-w-[20ch] font-wi-display text-[clamp(2.6rem,6.4vw,5.2rem)] font-extrabold uppercase leading-[0.92]"
        >
          {title}
        </motion.h1>

        {description ? (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease }}
            className="mt-6 max-w-[56ch] text-pretty font-wi-body text-[15.5px] leading-relaxed text-wi-stone-paper/70"
          >
            {description}
          </motion.p>
        ) : null}

        {children ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease }}
            className="mt-9"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
