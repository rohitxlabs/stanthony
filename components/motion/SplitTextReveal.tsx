"use client";

import { useRef } from "react";
import { gsap, MOTION_TOKENS, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface SplitTextRevealProps {
  text: string;
  as?: "h2" | "h3" | "p";
  mode?: "words" | "chars";
  className?: string;
  start?: string;
}

export function SplitTextReveal({
  text,
  as: Tag = "h2",
  mode = "words",
  className = "",
  start = "top 86%",
}: SplitTextRevealProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = rootRef.current;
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
        const units = el.querySelectorAll<HTMLElement>("[data-split-unit]");
        if (units.length === 0) return;

        if (reduced) {
          gsap.set(units, { yPercent: 0, opacity: 1 });
          return;
        }

        gsap.fromTo(
          units,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: desktop ? 0.72 : 0.55,
            stagger: mode === "chars" ? 0.02 : desktop ? 0.045 : 0.03,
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
  }, [text, mode, start]);

  const words = text.split(" ");

  return (
    <Tag ref={rootRef} aria-label={text} className={className}>
      {mode === "chars"
        ? words.map((word, wIdx) => (
            <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
              {word.split("").map((char, cIdx) => (
                <span
                  key={`${char}-${cIdx}`}
                  aria-hidden="true"
                  className="inline-block overflow-hidden align-bottom"
                >
                  <span data-split-unit className="inline-block will-change-transform">
                    {char}
                  </span>
                </span>
              ))}
              {wIdx < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))
        : words.map((word, wIdx) => (
            <span
              key={`${word}-${wIdx}`}
              aria-hidden="true"
              className="inline-block overflow-hidden align-bottom"
            >
              <span data-split-unit className="inline-block will-change-transform">
                {word}
                {wIdx < words.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
    </Tag>
  );
}
