"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_TOKENS, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface ImageMaskRevealProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  parallax?: boolean;
  hoverZoom?: boolean;
  preload?: boolean;
}

export function ImageMaskReveal({
  src,
  alt,
  sizes,
  className = "aspect-[4/3] rounded-xl border border-cream-border shadow-[0_8px_30px_rgba(16,42,67,0.08)]",
  imageClassName = "object-cover object-center",
  parallax = false,
  hoverZoom = true,
  preload = false,
}: ImageMaskRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const parallaxWrapRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const frame = frameRef.current;
    const parallaxWrap = parallaxWrapRef.current;
    if (!frame || !parallaxWrap) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduced } = context.conditions ?? {};

        if (reduced) {
          gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)" });
          gsap.set(parallaxWrap, { scale: 1, yPercent: 0 });
          return;
        }

        // Clipping-mask & scale-settle entrance
        gsap.fromTo(
          frame,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.75 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: desktop ? 0.95 : 0.7,
            ease: MOTION_TOKENS.easeOut,
            scrollTrigger: {
              trigger: frame,
              start: "top 86%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          parallaxWrap,
          { scale: parallax ? (desktop ? 1.15 : 1.08) : desktop ? 1.09 : 1.04 },
          {
            scale: parallax && desktop ? 1.08 : 1,
            duration: desktop ? 1.15 : 0.8,
            ease: MOTION_TOKENS.easeOut,
            scrollTrigger: {
              trigger: frame,
              start: "top 86%",
              once: true,
            },
          }
        );

        // Subtle vertical parallax on desktop only (disabled on mobile for performance)
        if (parallax && desktop) {
          gsap.fromTo(
            parallaxWrap,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, [parallax]);

  return (
    <div ref={frameRef} className={`group relative w-full overflow-hidden ${className}`}>
      <div
        ref={parallaxWrapRef}
        className={`relative w-full h-full will-change-transform ${
          parallax ? "scale-[1.08]" : ""
        }`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes={sizes}
          className={`${imageClassName} ${
            hoverZoom
              ? "transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              : ""
          }`}
        />
      </div>
    </div>
  );
}
