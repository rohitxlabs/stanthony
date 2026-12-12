import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { LightboxGallery } from "@/components/LightboxGallery";
import { EVENT_CATEGORIES, GALLERY_PHOTOS } from "@/lib/gallery-data";

export const metadata: Metadata = {
  title: "School Gallery",
  description:
    "View authentic campus, classroom, science exhibition, sports, and cultural celebration photographs from Saint Anthony's School, Haldibari.",
};

export default function GalleryPage() {
  const categoryCount = EVENT_CATEGORIES.length - 1;

  return (
    <>
      <PageHero
        eyebrow="Everyday Extraordinary"
        title="Saint Anthony's School Gallery."
        subtitle="Real photographs capturing student curiosity, stage confidence, teamwork on the sports field, and vibrant campus life."
        image="/picture/164331.jpg"
        imageAlt="Students celebrating with trophies in front of Saint Anthony's School Annual Sports banner"
      />

      {/* Gallery Overview Bar */}
      <section className="bg-navy text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimateReveal stagger>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div data-animate="item">
                <AnimatedCounter
                  value={`${GALLERY_PHOTOS.length}`}
                  className="font-serif text-3xl text-white font-normal"
                />
                <p className="text-xs text-white/75 mt-1">Authentic campus photographs</p>
              </div>
              <div data-animate="item">
                <AnimatedCounter
                  value={`${categoryCount}`}
                  className="font-serif text-3xl text-white font-normal"
                />
                <p className="text-xs text-white/75 mt-1">Event &amp; campus categories</p>
              </div>
              <div data-animate="item" className="col-span-2 md:col-span-1 flex items-center">
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Select any photograph to open full-screen lightbox view with arrow-key and swipe-friendly navigation.
                </p>
              </div>
            </div>
          </AnimateReveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Campus Photography"
              title="Moments across every season of school life."
              subtitle="Filter by category or explore the full masonry collection."
            />
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors shrink-0"
            >
              <span>Explore Events Page</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <LightboxGallery
            photos={GALLERY_PHOTOS}
            showCategoryFilters
            variant="masonry"
          />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
