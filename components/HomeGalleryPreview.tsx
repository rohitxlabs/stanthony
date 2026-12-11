import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_PHOTOS } from "@/lib/gallery-data";
import { LightboxGallery } from "@/components/LightboxGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimateReveal } from "@/components/motion/AnimateReveal";

const HOME_GALLERY_IDS = [
  "164316",
  "164320",
  "164370",
  "164321",
  "164338",
  "164355",
  "164368",
  "164325",
];

export function HomeGalleryPreview() {
  const featured = HOME_GALLERY_IDS.map((id) =>
    GALLERY_PHOTOS.find((photo) => photo.id === id)
  ).filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));

  return (
    <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Everyday Extraordinary"
              title="A glimpse into our world."
              subtitle="Moments from INVENTIA 2.0, Annual Sports, stage performances, and creative campus life."
            />
            <div className="flex flex-wrap items-center gap-3 shrink-0">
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
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 rounded-md border border-cream-border bg-white px-5 py-2.5 text-sm font-medium text-navy hover:border-navy/30 transition-all"
              >
                <span>View school gallery</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </AnimateReveal>

        <LightboxGallery
          photos={featured}
          showCategoryFilters={false}
          variant="masonry"
        />
      </div>
    </section>
  );
}
