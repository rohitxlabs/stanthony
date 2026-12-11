"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const textRef = useRef<HTMLParagraphElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;

    // Extract leading/pure numeric part (e.g. "1995", "4 Houses", "8+ Streams")
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) return;

    const targetNum = parseInt(match[1], 10);
    const suffix = match[2] ?? "";
    const startNum = targetNum >= 1000 ? targetNum - 45 : 0;

    const mm = gsap.matchMedia();

    mm.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};
        if (reduced) {
          el.textContent = value;
          return;
        }

        const proxy = { current: startNum };
        el.textContent = `${startNum}${suffix}`;

        gsap.to(proxy, {
          current: targetNum,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(proxy.current)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = value;
          },
        });
      }
    );

    return () => mm.revert();
  }, [value]);

  return (
    <p ref={textRef} className={className}>
      {value}
    </p>
  );
}
