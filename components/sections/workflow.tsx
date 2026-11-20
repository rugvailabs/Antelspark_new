"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAGES = [
  {
    key: "request",
    label: "Request",
    desc: "A task, question, or ticket enters the pipeline — from chat, email, or an internal tool.",
    readout: "INPUT · QUEUED",
  },
  {
    key: "retrieve",
    label: "Retrieve",
    desc: "The agent pulls only what's relevant from your documents, APIs, and systems of record.",
    readout: "CONTEXT · 14 SOURCES",
  },
  {
    key: "reason",
    label: "Reason",
    desc: "It decides what needs to happen, and in what order, to resolve the task.",
    readout: "PLAN · 6 STEPS",
  },
  {
    key: "act",
    label: "Act",
    desc: "It calls your actual systems — CRMs, databases, internal APIs — taking real action, not just suggesting one.",
    readout: "TOOLS · EXECUTING",
  },
  {
    key: "review",
    label: "Review",
    desc: "Confident outcomes ship automatically. Anything uncertain routes to a human before it goes out.",
    readout: "VERIFIED · SHIPPED",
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

export default function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const stageRef = useRef(0);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) {
        // static, fully-assembled system — no pin, no scrub
        gsap.set(".sys-flow", { width: "100%" });
        gsap.utils.toArray<HTMLElement>(".sys-node").forEach((n) => {
          n.dataset.active = "true";
        });
        setStage(STAGES.length - 1);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 640px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=280%",
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                STAGES.length - 1,
                Math.floor(self.progress * STAGES.length),
              );
              if (idx !== stageRef.current) {
                stageRef.current = idx;
                setStage(idx);
              }
              if (progressRef.current) {
                progressRef.current.textContent = String(
                  Math.round(self.progress * 100),
                ).padStart(3, "0");
              }
            },
          },
        });

        tl.to(".sys-flow", { width: "100%", ease: "none", duration: STAGES.length }, 0);

        STAGES.forEach((_, i) => {
          const pos = i === 0 ? 0.01 : i * 1 + 0.15;
          tl.to(
            `.sys-node-${i} .sys-core`,
            { backgroundColor: "#b9502b", borderColor: "#e7e2d5", duration: 0.3 },
            pos,
          );
          tl.to(
            `.sys-node-${i} .sys-num`,
            { color: "#e7e2d5", duration: 0.3 },
            pos,
          );
        });
      });

      // mobile: stages reveal in sequence, line draws per row — no pin
      mm.add("(max-width: 639px)", () => {
        gsap.utils.toArray<HTMLElement>(".sysm-row").forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 85%" },
            },
          );
        });
        gsap.fromTo(
          ".sysm-rail",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: ".sysm-track",
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          },
        );
      });

      // packets flow continuously, independent of scroll — the system is alive
      gsap.utils.toArray<HTMLElement>(".sys-packet").forEach((p, i) => {
        gsap.fromTo(
          p,
          { left: "0%", opacity: 0 },
          {
            left: "99%",
            opacity: 1,
            duration: 3,
            ease: "none",
            repeat: -1,
            delay: i * 1.05,
            onRepeat: () => gsap.set(p, { opacity: 0 }),
            onUpdate: function () {
              if (this.progress() > 0.04 && this.progress() < 0.94) {
                gsap.set(p, { opacity: 1 });
              } else {
                gsap.set(p, { opacity: 0 });
              }
            },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".sysm-packet").forEach((p, i) => {
        gsap.fromTo(
          p,
          { top: "0%" },
          { top: "98%", duration: 4, ease: "none", repeat: -1, delay: i * 1.6 },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section
      id="system"
      ref={sectionRef}
      className={`wi-noise relative overflow-hidden bg-wi-graphite text-wi-stone-paper ${
        reduced ? "py-28" : "sm:h-[100svh]"
      }`}
    >

      {/* ===== desktop: pinned scene ===== */}
      <div className={`relative hidden h-full flex-col justify-between px-10 py-24 sm:flex ${reduced ? "min-h-[80svh]" : ""}`}>
        <div className="flex items-baseline justify-between">
          <p className="flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-sand">
            <span className="inline-block h-1.5 w-1.5 animate-pulse bg-wi-orange" />
            System / Agent Pipeline — Live
          </p>
          <p className="font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-steel-line/70">
            Progress <span ref={progressRef} className="text-wi-orange">000</span>%
          </p>
        </div>

        <div className="grid grid-cols-12 items-end gap-6">
          <div className="col-span-7">
            <p className="mb-3 font-wi-mono text-[11px] uppercase tracking-[0.18em] text-wi-steel-line/80">
              Stage 0{stage + 1} / 05
            </p>
            <div className="relative h-[clamp(5rem,11vw,9.5rem)]">
              <AnimatePresence mode="popLayout">
                <motion.h2
                  key={stage}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 font-wi-display text-[clamp(4rem,9vw,8rem)] font-extrabold uppercase leading-[0.9]"
                >
                  {STAGES[stage].label}
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>
          <div className="col-span-5 pb-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="max-w-[40ch] font-wi-body text-[15px] leading-relaxed text-wi-stone-paper/75">
                  {STAGES[stage].desc}
                </p>
                <p className="mt-4 font-wi-mono text-[10.5px] uppercase tracking-[0.16em] text-wi-olive">
                  {STAGES[stage].readout}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* schematic track */}
        <div className="relative mt-10 h-[90px]">
          {/* base rail */}
          <div className="absolute left-0 right-0 top-[28px] h-px bg-wi-steel/50" />
          {/* active flow — width driven by scrub; packets live inside it */}
          <div className="sys-flow absolute left-0 top-[26px] h-[5px] w-0 overflow-hidden">
            <div className="absolute left-0 right-0 top-[2px] h-px bg-wi-orange" />
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="sys-packet absolute top-0 h-[5px] w-[22px] bg-wi-orange"
                style={{ left: 0 }}
              />
            ))}
          </div>
          {/* nodes */}
          {STAGES.map((s, i) => (
            <div
              key={s.key}
              className={`sys-node sys-node-${i} absolute top-0 -translate-x-1/2`}
              style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }}
            >
              <div className="sys-core mx-auto h-[18px] w-[18px] rotate-45 border-[1.5px] border-wi-steel bg-wi-graphite" />
              <p className="sys-num mt-4 text-center font-wi-mono text-[10px] uppercase tracking-[0.14em] text-wi-steel">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== mobile: vertical live rail ===== */}
      <div className="relative px-6 py-24 sm:hidden">
        <p className="mb-3 flex items-center gap-2.5 font-wi-mono text-[10.5px] uppercase tracking-[0.2em] text-wi-sand">
          <span className="inline-block h-1.5 w-1.5 animate-pulse bg-wi-orange" />
          System / Agent Pipeline
        </p>
        <h2 className="mb-12 font-wi-display text-[2.4rem] font-extrabold uppercase leading-[0.92]">
          Watch a task move through.
        </h2>

        <div className="sysm-track relative pl-10">
          {/* rail */}
          <div className="absolute bottom-2 left-[8px] top-2 w-px bg-wi-steel/50" />
          <div className="sysm-rail absolute bottom-2 left-[7px] top-2 w-[3px] origin-top bg-wi-orange/80" />
          <span className="sysm-packet absolute left-[5px] h-[14px] w-[7px] bg-wi-orange" style={{ top: 0 }} />

          <div className="flex flex-col gap-12">
            {STAGES.map((s, i) => (
              <div key={s.key} className="sysm-row relative">
                <div className="absolute -left-[38px] top-1 h-[14px] w-[14px] rotate-45 border-[1.5px] border-wi-orange bg-wi-graphite" />
                <p className="font-wi-mono text-[10px] uppercase tracking-[0.16em] text-wi-steel-line/80">
                  Stage 0{i + 1}
                </p>
                <h3 className="mt-1 font-wi-display text-2xl font-extrabold uppercase">
                  {s.label}
                </h3>
                <p className="mt-2 max-w-[40ch] font-wi-body text-[13.5px] leading-relaxed text-wi-stone-paper/70">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
