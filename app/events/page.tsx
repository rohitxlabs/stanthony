import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { EventsExplorer } from "@/components/EventsExplorer";
import { GALLERY_PHOTOS } from "@/lib/gallery-data";
import { LightboxGallery } from "@/components/LightboxGallery";

export const metadata: Metadata = {
  title: "Events & Activities",
  description:
    "Explore authentic event photography from Saint Anthony's School: INVENTIA 2.0 Expo, Annual Sports, Cultural & Stage performances, Art & Rangoli, and Children's Day.",
};

const EVENT_SUMMARIES = [
  {
    title: "INVENTIA 2.0 — Expo of Knowledge, Creativity & Fun",
    description:
      "Students across Mathematics, Biology, Chemistry, Physics, Computer Science, AI & Robotics, and Commerce showcase working models, wireless rovers, and live drone flights.",
  },
  {
    title: "Annual Sports & Four-House Athletics",
    description:
      "St. Patrick, St. Francis, St. Thomas, and St. Teresa houses gather on the school field for opening ribbon and balloon ceremonies, track competitions, and podium awards.",
  },
  {
    title: "Cultural, Stage, Art & Children's Day",
    description:
      "Classical dance ensembles, acrobatic stage formations, festive winter performances, floral rangoli artistry, lamp lighting, and Children's Day addresses celebrating student talent.",
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Life at Saint Anthony's School"
        title="Celebrating moments, creating memories."
        subtitle="Explore authentic event photography from INVENTIA 2.0, Annual Sports, stage celebrations, floral rangoli, and student-led activities."
        image="/picture/164321.jpg"
        imageAlt="Students performing a cultural tableau on the Saint Anthony's School stage"
      />

      {/* Event Highlights Overview */}
      <section className="bg-white py-14 md:py-16 border-b border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal stagger>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EVENT_SUMMARIES.map((summary) => (
                <div
                  key={summary.title}
                  data-animate="item"
                  className="rounded-xl border border-cream-border bg-cream/40 p-6 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  <h2 className="font-serif text-xl font-medium text-ink leading-snug">
                    {summary.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-body">{summary.description}</p>
                </div>
              ))}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Filterable Event Gallery */}
      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="School Event Archive"
              title="Browse by event category."
              subtitle="Click any photograph to open full-screen view with keyboard or button navigation."
            />
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-muted transition-colors shrink-0"
            >
              <span>Switch to masonry gallery view</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <Suspense
            fallback={
              <LightboxGallery
                photos={GALLERY_PHOTOS}
                showCategoryFilters
                variant="grid"
              />
            }
          >
            <EventsExplorer />
          </Suspense>
        </div>
      </section>

      <CallToAction
        eyebrow="Join Our Community"
        title="Experience campus life at Saint Anthony's."
        subtitle="Explore our Nursery to Class XII admissions process or arrange a visit to Haldibari."
        primaryLabel="Explore admissions"
        primaryHref="/admissions"
        secondaryLabel="Contact school office"
        secondaryHref="/contact"
      />
    </>
  );
}
