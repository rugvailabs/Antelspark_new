import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Clip-path frame reveal + name slide-up for every ProjectPanel within scope. */
export function useProjectReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".proj-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 10% 14% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 78%" },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".proj-name").forEach((name) => {
        gsap.fromTo(
          name,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: name, start: "top 92%" },
          },
        );
      });
    },
    { scope },
  );
}
