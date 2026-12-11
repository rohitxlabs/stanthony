"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { EVENT_CATEGORIES, type EventCategory, type GalleryPhoto } from "@/lib/gallery-data";
import { gsap, MOTION_TOKENS, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface LightboxGalleryProps {
  photos: GalleryPhoto[];
  initialCategory?: EventCategory;
  showCategoryFilters?: boolean;
  variant?: "editorial" | "grid" | "masonry";
}

export function LightboxGallery({
  photos,
  initialCategory = "All Events",
  showCategoryFilters = true,
  variant = "grid",
}: LightboxGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredPhotos =
    selectedCategory === "All Events"
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  useIsomorphicLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduced } = context.conditions ?? {};
        const items = grid.querySelectorAll<HTMLElement>("[data-gallery-item]");
        if (items.length === 0) return;

        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0, scale: 1 });
          return;
        }

        gsap.set(items, { opacity: 0, y: desktop ? 24 : 14, scale: 0.98 });

        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: desktop ? 0.68 : 0.5,
              stagger: 0.06,
              ease: MOTION_TOKENS.easeOut,
              clearProps: "transform",
            });
          },
        });
      }
    );

    return () => mm.revert();
  }, [selectedCategory, variant]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, goNext, goPrev]);

  const handleCategoryChange = (cat: EventCategory) => {
    setSelectedCategory(cat);
    setActiveIndex(null);
  };

  const containerClass =
    variant === "masonry"
      ? "columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
      : variant === "editorial"
        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-[230px]"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5";

  return (
    <div>
      {showCategoryFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery photographs by event category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {EVENT_CATEGORIES.map((category) => {
            const count =
              category === "All Events"
                ? photos.length
                : photos.filter((p) => p.category === category).length;
            if (count === 0) return null;
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all ${
                  isActive
                    ? "bg-navy text-white shadow-xs"
                    : "bg-white text-slate-body border border-cream-border hover:border-navy/30 hover:text-navy"
                }`}
              >
                {category}
                <span
                  className={`ml-2 text-[11px] ${
                    isActive ? "text-gold" : "text-slate-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Masonry / Editorial / Grid Gallery */}
      <div ref={gridRef} className={containerClass}>
        {filteredPhotos.map((photo, index) => {
          const isPortrait = photo.height > photo.width;
          const spanClass =
            variant === "editorial"
              ? photo.layoutSpan === "wide"
                ? "sm:col-span-2"
                : photo.layoutSpan === "tall"
                  ? "sm:row-span-2"
                  : ""
              : "";

          const aspectClass =
            variant === "masonry"
              ? isPortrait
                ? "aspect-[3/4] break-inside-avoid"
                : index % 4 === 0
                  ? "aspect-[4/3] break-inside-avoid"
                  : "aspect-[3/2] break-inside-avoid"
              : variant === "editorial"
                ? "h-full min-h-[220px]"
                : "aspect-[3/2]";

          return (
            <button
              key={photo.id}
              data-gallery-item
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative w-full overflow-hidden rounded-xl border border-cream-border bg-white text-left shadow-[0_2px_14px_rgba(16,42,67,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(16,42,67,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${spanClass} ${aspectClass}`}
              aria-label={`View photograph: ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  photo.layoutSpan === "wide"
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                  photo.objectPosition === "top" ? "object-top" : "object-center"
                }`}
              />

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy shadow-sm">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {photo.category}
                  </span>
                  <p className="mt-0.5 font-serif text-base font-medium text-white leading-snug">
                    {photo.title}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-Screen Lightbox Dialog */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-navy-deep/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-white/85 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-gold">
                {activePhoto.category}
              </span>
              <span className="text-xs text-white/70">
                {activeIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close full-screen preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 my-4 max-w-6xl w-full mx-auto flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-1 sm:left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-deep/75 border border-white/20 text-white hover:bg-white hover:text-navy transition-colors"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative w-full h-full max-h-[75vh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="95vw"
                className="object-contain"
                loading="eager"
              />
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-1 sm:right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-deep/75 border border-white/20 text-white hover:bg-white hover:text-navy transition-colors"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-3xl w-full mx-auto text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg sm:text-xl font-medium text-white">
              {activePhoto.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-white/75">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
