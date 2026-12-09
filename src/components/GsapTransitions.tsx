"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GsapTransitions({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = root.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(".site-header", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
      gsap.fromTo(
        ".hero-copy > *",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, delay: 0.12, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-visual-wrap",
        { scale: 0.94, opacity: 0, rotate: 1.5 },
        { scale: 1, opacity: 1, rotate: 0, duration: 1.2, delay: 0.25, ease: "power3.out" },
      );

      gsap.utils.toArray<HTMLElement>("main > section:not(.hero-section), main > footer").forEach((section) => {
        // Leave card and timeline opacity to their Framer Motion viewport animations.
        // Animating the same nodes from both libraries can keep them visually hidden.
        const content = section.querySelectorAll(
          ".section-kicker, .showcase-heading, .bio-grid > *, .bio-metrics > *, .contact-bottom",
        );
        gsap.fromTo(
          content,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          },
        );
      });
    }, element);

    return () => context.revert();
  }, []);

  return (
    <div ref={root} className="gsap-root">
      {children}
    </div>
  );
}
