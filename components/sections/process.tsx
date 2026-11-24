"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;
      const steps = STEPS.length;

      const tween = gsap.to(track, {
        x: () => -section.offsetWidth * (steps - 1),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (steps - 1) * 1.1}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActive(Math.min(steps - 1, Math.round(self.progress * (steps - 1))));
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  /* reduced motion: simple stacked layout, no pin, no horizontal travel */
  if (reduced) {
    return (
      <section className="wi-noise relative bg-wi-stone-paper px-6 py-28 text-wi-graphite sm:px-10">
        <p className="mb-12 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
          <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
          How We Work
        </p>
        <div className="flex flex-col gap-16">
          {STEPS.map((step) => (
            <div key={step.index} className="flex max-w-[760px] items-start gap-8">
              <span className="font-wi-display text-6xl font-extrabold text-wi-sand">{step.index}</span>
              <div>
                <h3 className="font-wi-display text-3xl font-extrabold uppercase">{step.title}</h3>
                <p className="mt-3 font-wi-body text-[15px] leading-relaxed text-wi-graphite/70">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="wi-noise relative h-[100svh] overflow-hidden bg-wi-stone-paper text-wi-graphite"
    >

      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-6 pt-24 sm:px-10">
        <p className="flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
          <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
          How We Work
        </p>
        <div className="flex items-center gap-1.5">
          {STEPS.map((step, i) => (
            <span
              key={step.index}
              className={`h-[3px] w-7 transition-colors duration-300 ${
                i <= active ? "bg-wi-orange" : "bg-wi-graphite/15"
              }`}
            />
          ))}
        </div>
      </div>

      <div ref={trackRef} className="flex h-full" style={{ width: `${STEPS.length * 100}%` }}>
        {STEPS.map((step) => (
          <div
            key={step.index}
            className="flex h-full w-full shrink-0 flex-col items-start justify-center px-6 sm:px-10"
            style={{ width: `${100 / STEPS.length}%` }}
          >
            <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-4 sm:flex-row sm:items-center sm:gap-14">
              <span
                aria-hidden="true"
                className="select-none font-wi-display text-[9rem] font-extrabold leading-none text-wi-sand/60 sm:text-[15rem]"
              >
                {step.index}
              </span>
              <div className="max-w-[44ch] sm:-ml-16 sm:pt-16">
                <h3 className="mb-4 font-wi-display text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold uppercase leading-[0.95]">
                  {step.title}
                </h3>
                <p className="font-wi-body text-[15px] leading-relaxed text-wi-graphite/70 sm:text-base">
                  {step.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="absolute bottom-8 right-6 font-wi-mono text-[10px] uppercase tracking-[0.18em] text-wi-steel sm:right-10">
        Scroll to advance —
      </p>
    </section>
  );
}
