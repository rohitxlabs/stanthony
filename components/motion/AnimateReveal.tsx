"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_TOKENS, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface AnimateRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  delay?: number;
  start?: string;
}

export function AnimateReveal({
  children,
  className = "",
  stagger = false,
  delay = 0,
  start = "top 86%",
}: AnimateRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduced } = context.conditions ?? {};
        const targets = stagger
          ? el.querySelectorAll<HTMLElement>("[data-animate='item']")
          : [el];

        if (targets.length === 0) return;

        if (reduced) {
          gsap.set(targets, { opacity: 1, y: 0, clearProps: "transform" });
          return;
        }

        const yOffset = desktop ? 26 : 14;
        const duration = desktop ? MOTION_TOKENS.duration : 0.6;

        gsap.fromTo(
          targets,
          { opacity: 0, y: yOffset },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: stagger ? (desktop ? MOTION_TOKENS.stagger : 0.06) : 0,
            ease: MOTION_TOKENS.easeOut,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [stagger, delay, start]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
