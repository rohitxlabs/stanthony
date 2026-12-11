"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_TOKENS, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({ eyebrow, title, subtitle, image, imageAlt }: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};
        const items = hero.querySelectorAll<HTMLElement>("[data-hero-item]");

        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0 });
          if (bgRef.current) gsap.set(bgRef.current, { scale: 1 });
          return;
        }

        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: MOTION_TOKENS.easeOut,
            clearProps: "transform",
          }
        );

        if (bgRef.current) {
          gsap.fromTo(
            bgRef.current,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 1.4,
              ease: "power2.out",
              clearProps: "transform",
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-navy text-white py-16 sm:py-20 lg:py-24"
    >
      {image && imageAlt && (
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C2942]/92 via-[#113554]/84 to-[#113554]/65"
          />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            data-hero-item
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"
          >
            {eyebrow}
          </p>
          <h1
            data-hero-item
            className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.1] tracking-tight text-white"
          >
            {title}
          </h1>
          <p
            data-hero-item
            className="mt-4 text-base sm:text-lg leading-relaxed text-white/85"
          >
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
