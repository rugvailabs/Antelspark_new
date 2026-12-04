"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const filmLayerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // respect reduced motion: hold the film on its first frame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (query.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const filmLayer = filmLayerRef.current;
      const content = contentRef.current;
      if (!section || !filmLayer || !content) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=65%",
          scrub: 0.6,
        },
      })
        .to(filmLayer, { scale: 1.08, filter: "saturate(0.3) brightness(0.7)", opacity: 0.6 }, 0)
        .to(content, { yPercent: -8, opacity: 0.25 }, 0);
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[100svh] min-h-[720px] w-full flex-col overflow-hidden bg-wi-graphite"
    >
      {/* the film */}
      <div
        ref={filmLayerRef}
        className="absolute inset-0 origin-center"
        style={{ willChange: "transform, filter, opacity" }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/hero-loop-new.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* warm-industrial grade: graphite anchor on the text side, warmth preserved on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(95deg, rgba(21,19,15,0.88) 0%, rgba(21,19,15,0.62) 34%, rgba(21,19,15,0.18) 58%, rgba(33,31,28,0.05) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(21,19,15,0.35) 0%, rgba(21,19,15,0.25) 40%, rgba(21,19,15,0.88) 78%, rgba(21,19,15,0.96) 100%)",
          }}
        />
        {/* bottom seat for the scroll cue + section handoff */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: "linear-gradient(0deg, rgba(21,19,15,0.75) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* accessible heading */}
      <h1 className="sr-only">Every system has its mechanism.</h1>

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 sm:justify-center sm:px-10 sm:pb-0">
        <div ref={contentRef} className="relative sm:max-w-[520px] sm:pl-[6%]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mb-4 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand"
          >
            Antelspark — Technology &amp; Digital Partner
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease }}
            aria-hidden="true"
            className="select-none font-wi-display text-[clamp(2.2rem,6.2vw,3.9rem)] font-extrabold uppercase leading-[0.94] text-wi-stone-paper"
          >
            Every system
            <br />
            has its mechanism.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease }}
            className="mt-5 max-w-[38ch] text-pretty font-wi-body text-[15px] leading-relaxed text-wi-stone-paper/85"
          >
            From first idea to launch and growth, we design, build, and run
            the software, systems, and digital presence your business runs on.
          </motion.p>

          <motion.a
            href="#capabilities"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="group mt-8 inline-flex items-center gap-2 font-wi-mono text-[12px] uppercase tracking-[0.1em] text-wi-stone-paper transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-graphite"
          >
            See How We Work
            <ArrowRight
              size={15}
              strokeWidth={2}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </motion.a>
        </div>
      </div>

      {/* scroll cue */}
      <div className="relative z-10 hidden items-center gap-2 pb-7 pl-10 sm:flex">
        <span className="h-px w-8 bg-wi-steel-line/50" />
        <span className="font-wi-mono text-[9.5px] uppercase tracking-[0.18em] text-wi-steel-line/70">
          Scroll
        </span>
      </div>
    </section>
  );
}
