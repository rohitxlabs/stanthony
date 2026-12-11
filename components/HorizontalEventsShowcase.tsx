"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import {
  getStickyHeaderHeight,
  gsap,
  MOTION_TOKENS,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const EVENT_STORIES = [
  {
    category: "INVENTIA 2.0 Expo",
    title: "Robotics Rovers & Working Models",
    description:
      "Students across Mathematics, Biology, Chemistry, Physics, and Computer Science demonstrate wireless rovers and interactive prototypes in the Devnagar courtyard.",
    image: "/picture/164372.jpg",
    alt: "Students operating wireless robotic rovers in front of Saint Anthony's School",
    href: "/events?category=INVENTIA+2.0+Expo",
  },
  {
    category: "Annual Sports",
    title: "Annual Sports Champions",
    description:
      "Student athletes celebrating trophies and medals together in front of the Annual Sports Saint Anthony's School banner.",
    image: "/picture/164331.jpg",
    alt: "Student champions with trophies in front of the Annual Sports banner",
    href: "/events?category=Annual+Sports",
  },
  {
    category: "Cultural & Stage",
    title: "Classical Dance & Stage Arts",
    description:
      "Expressive choreography, acrobatic formations, and festive ensembles bring music and tradition onto the campus stage.",
    image: "/picture/164376.jpg",
    alt: "Students in classical dance attire performing on the INVENTIA 2.0 stage",
    href: "/events?category=Cultural+%26+Stage",
  },
  {
    category: "Annual Sports",
    title: "Four-House Torch & Flag Parade",
    description:
      "House leaders representing St. Patrick, St. Francis, St. Thomas, and St. Teresa unite in spirit across track and field meets.",
    image: "/picture/164343.jpg",
    alt: "House captains wearing sashes for St. Patrick, St. Francis, St. Thomas, and St. Teresa houses",
    href: "/events?category=Annual+Sports",
  },
  {
    category: "Campus & Celebrations",
    title: "Children's Day Celebrations",
    description:
      "Joyful campus celebrations encouraging students to dream big and grow with confidence across every grade.",
    image: "/picture/IMG20261114114358.jpg",
    alt: "Educator addressing students under the Happy Children's Day banner",
    href: "/events?category=Campus+%26+Celebrations",
  },
];

export function HorizontalEventsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, mobile, reduced } = context.conditions ?? {};
        const cards = track.querySelectorAll<HTMLElement>("[data-event-card]");

        if (reduced) {
          gsap.set(cards, { opacity: 1, y: 0 });
          return;
        }

        if (mobile) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: MOTION_TOKENS.easeOut,
              clearProps: "transform",
              scrollTrigger: {
                trigger: section,
                start: "top 86%",
                once: true,
              },
            }
          );
          return;
        }

        if (desktop) {
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: () => `top ${getStickyHeaderHeight()}px`,
              end: () => `+=${Math.max(600, getScrollDistance() * 0.95)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 5,
            },
          });

          tl.to(
            track,
            {
              x: () => -getScrollDistance(),
              ease: "none",
            },
            0
          );

          if (progress) {
            tl.fromTo(
              progress,
              { scaleX: 0 },
              { scaleX: 1, ease: "none" },
              0
            );
          }
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative">
      <section
        ref={sectionRef}
        aria-label="School Events Showcase"
        className="bg-white py-14 lg:py-16 overflow-hidden"
      >
      {/* Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 lg:mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
              Life at Saint Anthony&apos;s School
            </p>
            <SplitTextReveal
              as="h2"
              mode="words"
              text="There's always something to discover."
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.14] tracking-tight text-ink"
            />
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink shadow-xs hover:bg-gold-hover transition-all"
            >
              <span>Explore All Events</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Desktop Horizontal Scroll Progress Track */}
        <div className="hidden lg:block mt-6 h-[2px] w-full bg-cream-border overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="h-full w-full bg-navy origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>

      {/* Horizontal Track: Pinned GSAP Scrub on Desktop, Smooth Touch Snap Strip on Mobile */}
      <div
        ref={viewportRef}
        className="w-full overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 w-max will-change-transform"
        >
          {EVENT_STORIES.map((story) => (
            <article
              key={story.title}
              data-event-card
              className="group snap-start w-[82vw] sm:w-[62vw] md:w-[48vw] lg:w-[44vw] max-w-[580px] shrink-0 flex flex-col rounded-xl border border-cream-border bg-white p-4 shadow-[0_4px_20px_rgba(16,42,67,0.05)] transition-all duration-300 hover:border-navy/25 hover:shadow-[0_14px_34px_rgba(16,42,67,0.1)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 45vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
                />
                <span className="absolute left-3.5 bottom-3.5 rounded-full bg-navy-deep/85 backdrop-blur-xs px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {story.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col pt-5 pb-2 px-1">
                <h3 className="font-serif text-[22px] sm:text-2xl font-medium leading-snug text-ink">
                  {story.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-body">
                  {story.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={story.href}
                    className="group/btn inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-xs sm:text-[13px] font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
                  >
                    <span>Explore {story.category}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </section>
    </div>
  );
}
