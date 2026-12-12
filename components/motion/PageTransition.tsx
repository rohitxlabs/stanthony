"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";

function resetScrollToTopIfNoHash() {
  if (typeof window === "undefined") return;
  if (window.location.hash) return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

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

    // Ensure every new route opens at the very top unless navigating to an anchor hash
    resetScrollToTopIfNoHash();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => {
        resetScrollToTopIfNoHash();
        ScrollTrigger.refresh();
      });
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

    const raf = requestAnimationFrame(() => {
      resetScrollToTopIfNoHash();
      ScrollTrigger.refresh();
    });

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
