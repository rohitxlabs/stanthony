"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const firstMountRef = useRef(true);

  useIsomorphicLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    // Skip animation on initial load so the hero paints instantaneously
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(raf);
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0.92 },
      {
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      }
    );

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      tween.kill();
    };
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="flex-1 flex flex-col">
      {children}
    </div>
  );
}
