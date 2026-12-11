"use client";

import { useRef, useState } from "react";
import { Quote } from "lucide-react";
import { ILLUSTRATIVE_TESTIMONIALS } from "@/lib/school-data";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const quoteWrapRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const current = ILLUSTRATIVE_TESTIMONIALS[index];

  useIsomorphicLayoutEffect(() => {
    const el = quoteWrapRef.current;
    if (!el) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, x: direction * 20 },
      { opacity: 1, x: 0, duration: 0.48, ease: "power2.out", clearProps: "transform" }
    );

    return () => {
      tween.kill();
    };
  }, [index, direction]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex(
      (prev) => (prev - 1 + ILLUSTRATIVE_TESTIMONIALS.length) % ILLUSTRATIVE_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % ILLUSTRATIVE_TESTIMONIALS.length);
  };

  return (
    <div className="rounded-2xl bg-ice px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 border border-[#DCE7EE]">
      <div className="max-w-3xl">
        <Quote className="h-7 w-7 text-navy/45 rotate-180" aria-hidden="true" />
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
          Our Community
        </p>
        <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-[34px] font-normal text-ink tracking-tight">
          Confidence grows in good company.
        </h2>

        <div ref={quoteWrapRef}>
          <blockquote className="mt-7">
            <p className="font-serif text-xl sm:text-2xl lg:text-[28px] leading-[1.35] text-navy-ink">
              &ldquo;{current.quote}&rdquo;
            </p>
          </blockquote>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-muted">
            {current.attribution} • {index + 1} of {ILLUSTRATIVE_TESTIMONIALS.length}
          </p>
        </div>

        <div className="mt-7 flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="rounded-md bg-navy px-4 py-2 text-xs sm:text-[13px] font-medium text-white hover:bg-navy-deep transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-md bg-navy px-4 py-2 text-xs sm:text-[13px] font-medium text-white hover:bg-navy-deep transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
