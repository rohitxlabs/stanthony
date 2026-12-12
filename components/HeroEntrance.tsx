"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCHOOL_INFO } from "@/lib/school-data";
import { useIntroNav } from "@/components/IntroNavContext";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroEntrance() {
  const { setNavRevealed } = useIntroNav();
  const sectionRef = useRef<HTMLElement>(null);
  const bgZoomRef = useRef<HTMLDivElement>(null);
  const mountSettleRef = useRef<HTMLDivElement>(null);
  const leftScrimRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);
  const arrivalCaptionRef = useRef<HTMLDivElement>(null);
  const navRevealedRef = useRef(false);

  const handleAssetLoad = () => {
    ScrollTrigger.refresh();
  };

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const bgZoom = bgZoomRef.current;
    const mountSettle = mountSettleRef.current;
    const leftScrim = leftScrimRef.current;
    const textCol = textColRef.current;
    const scrollCue = scrollCueRef.current;
    const arrivalCaption = arrivalCaptionRef.current;

    if (
      !section ||
      !bgZoom ||
      !mountSettle ||
      !leftScrim ||
      !textCol ||
      !scrollCue ||
      !arrivalCaption
    ) {
      return;
    }

    const syncNavbarState = (revealed: boolean) => {
      if (navRevealedRef.current !== revealed) {
        navRevealedRef.current = revealed;
        setNavRevealed(revealed);
      }
    };

    let active = true;
    const mm = gsap.matchMedia();

    const setupTimeline = (isDesktop: boolean) => {
      const pinEnd = isDesktop ? "+=145%" : "+=75%";
      const targetScale = isDesktop ? 1.24 : 1.14;

      // Ensure navbar starts hidden on initial landing at top of page (sync unconditionally on mount)
      const initialScrolledPast = window.scrollY > window.innerHeight * 0.75;
      navRevealedRef.current = initialScrolledPast;
      setNavRevealed(initialScrolledPast);

      // Subtle cinematic settle on initial load
      gsap.fromTo(
        mountSettle,
        { scale: 1.05 },
        { scale: 1, duration: 1.8, ease: "power2.out", clearProps: "transform" }
      );

      // Staggered editorial entrance for left-side typography
      const enterItems = textCol.querySelectorAll(".hero-enter");
      gsap.fromTo(
        enterItems,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        scrollCue,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.45, ease: "power2.out" }
      );

      gsap.set(bgZoom, {
        scale: 1,
        transformOrigin: isDesktop ? "54% 52%" : "50% 50%",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: pinEnd,
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 10,
          onUpdate: (self) => {
            if (self.progress >= 0.8) {
              syncNavbarState(true);
            } else if (self.progress < 0.76) {
              syncNavbarState(false);
            }
          },
          onRefresh: (self) => {
            syncNavbarState(self.progress >= 0.8);
          },
        },
      });

      // 1. Continuous, fluid zoom into the full-screen school background photograph
      tl.to(
        bgZoom,
        {
          scale: targetScale,
          duration: 1,
          ease: "power1.inOut",
        },
        0
      );

      // 2. Gradually fade out left introductory text and bottom scroll indicator
      tl.to(
        textCol,
        {
          opacity: 0,
          y: isDesktop ? -38 : -24,
          duration: 0.45,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        scrollCue,
        {
          opacity: 0,
          y: 10,
          duration: 0.25,
          ease: "power2.out",
        },
        0
      );

      // 3. Soften heavy left-side text scrim once text exits so the campus shines
      tl.to(
        leftScrim,
        {
          opacity: 0.3,
          duration: 0.55,
          ease: "power1.inOut",
        },
        0.15
      );

      // 4. Subtle arrival label near completion before revealing navbar & website
      tl.fromTo(
        arrivalCaption,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.26, ease: "power2.out" },
        0.65
      );
    };

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, isMobile, reduced } = context.conditions ?? {};
        if (reduced) {
          syncNavbarState(true);
          gsap.set(bgZoom, { scale: 1 });
          gsap.set(textCol, { opacity: 1, y: 0 });
          gsap.set(scrollCue, { opacity: 1, y: 0 });
          return;
        }
        if (isDesktop) {
          setupTimeline(true);
        } else if (isMobile) {
          setupTimeline(false);
        }
      }
    );

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      mm.revert();
    };
  }, [setNavRevealed]);

  return (
    <div className="relative">
      <section
        ref={sectionRef}
        aria-label="Saint Anthony's School Cinematic Entrance"
        className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-navy-deep text-white flex items-center"
      >
      {/* Full-Viewport School Background Image */}
      <div
        ref={bgZoomRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <div ref={mountSettleRef} className="relative w-full h-full will-change-transform">
          <Image
            src="/picture/164381.jpg"
            alt="Students and faculty gathered in front of the Saint Anthony's School building in Haldibari"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            onLoad={handleAssetLoad}
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Subtle Left-Weighted Dark Gradient Overlay for Editorial Legibility */}
      <div
        ref={leftScrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071929]/90 via-[#0B243B]/58 to-[#0B243B]/15"
      />

      {/* Cinematic Top/Bottom Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071929]/75 via-transparent to-[#071929]/30"
      />

      {/* Left-Side Introductory Composition */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div ref={textColRef} className="max-w-xl lg:max-w-2xl space-y-6">
          <p className="hero-enter text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Welcome to {SCHOOL_INFO.name}
          </p>

          <h1 className="hero-enter font-serif text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.06] tracking-tight text-white drop-shadow-xs">
            Shaping bright futures through quality education.
          </h1>

          <p className="hero-enter text-base sm:text-lg leading-relaxed text-white/85 max-w-lg">
            A joyful place to learn and grow in {SCHOOL_INFO.locationShort} — guiding young
            learners from {SCHOOL_INFO.grades} since {SCHOOL_INFO.established}.
          </p>

          <div className="hero-enter pt-2">
            <a
              href="#welcome"
              className="group inline-flex items-center gap-2.5 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-navy-ink shadow-lg transition-all duration-300 hover:bg-gold-hover hover:translate-y-[-1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Discover Our School</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator aligned to container grid */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 sm:bottom-9 z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <a
            ref={scrollCueRef}
            href="#welcome"
            aria-label="Scroll down to enter Saint Anthony's School"
            className="pointer-events-auto inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-gold transition-colors"
          >
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/40 p-1">
              <span className="h-1.5 w-1 rounded-full bg-gold animate-bounce motion-reduce:animate-none" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>Scroll to enter</span>
              <ArrowDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle Arrival Caption Revealed as Zoom Completes */}
      <div
        ref={arrivalCaptionRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 sm:bottom-14 z-10 px-4 text-center opacity-0"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          {SCHOOL_INFO.locationShort} • Est. {SCHOOL_INFO.established}
        </p>
        <p className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight drop-shadow-sm">
          {SCHOOL_INFO.name}
        </p>
      </div>
      </section>
    </div>
  );
}
