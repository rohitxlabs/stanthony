"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const MOTION_TOKENS = {
  easeOut: "power3.out",
  easeInOut: "power2.inOut",
  duration: 0.78,
  stagger: 0.09,
} as const;

export function getStickyHeaderHeight(): number {
  if (typeof document === "undefined") return 104;
  const header = document.querySelector("header");
  return header ? Math.round(header.getBoundingClientRect().height) : 104;
}

export { gsap, ScrollTrigger };
