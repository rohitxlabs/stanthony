import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Building2, Cpu, Monitor, Palette, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore campus spaces at Saint Anthony's School, Haldibari: multi-story classrooms, computing projects, science and robotics demonstrations, outdoor sports grounds, and stage arts.",
};

const FACILITY_SHOWCASES = [
  {
    id: "classrooms",
    icon: Building2,
    eyebrow: "Campus Wings & Courtyard",
    title: "Multi-Story Classrooms & Open Courtyard",
    description:
      "Multi-level classroom wings wrap around a sunlit central courtyard in Haldibari, supporting daily academic lessons, morning assemblies, and school-wide exhibitions.",
    image: "/picture/164381.jpg",
    alt: "Multi-story campus building and courtyard at Saint Anthony's School, Haldibari",
  },
  {
    id: "computing",
    icon: Monitor,
    eyebrow: "Digital & Computing",
    title: "Computer & Multimedia Learning",
    description:
      "Students develop practical digital fluency, programming concepts, and interactive multimedia presentations using modern computing setups showcased during school expos.",
    image: "/picture/164355.jpg",
    alt: "Students demonstrating computer programming and multimedia projects on laptops",
  },
  {
    id: "innovation",
    icon: Cpu,
    eyebrow: "STEM & Makerspace",
    title: "Science, AI & Robotics Demonstrations",
    description:
      "From biology and physics models to wireless rovers, sensor prototypes, and aerial drone demonstrations, learners explore engineering principles hands-on.",
    image: "/picture/164349.jpg",
    alt: "Students operating a custom robotics project in the Saint Anthony's School courtyard",
  },
  {
    id: "sports",
    icon: Award,
    eyebrow: "Athletics & Grounds",
    title: "Outdoor Sports Court & Field",
    description:
      "Open sports grounds and painted outdoor courts support Annual Sports Day, four-house competitions, track events, and daily physical activity.",
    image: "/picture/164366.jpg",
    alt: "Students testing an outdoor water-rocket launcher on the painted sports court",
  },
  {
    id: "cultural-stage",
    icon: Palette,
    eyebrow: "Arts & Expression",
    title: " Stage & Creative Arts",
    description:
      "Open-air courtyard and indoor auditorium stages host classical dance, yoga wellness demonstrations, annual cultural programmes, and floral rangoli art.",
    image: "/picture/164320.jpg",
    alt: "Students performing a coordinated stage formation during an annual cultural programme",
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow={`Our Campus • ${SCHOOL_INFO.locationShort}`}
        title="Spaces built for discovery and growth."
        subtitle="Every corner of Saint Anthony's School supports hands-on learning, teamwork, athletics, and creative expression."
        image="/picture/164381.jpg"
        imageAlt="Saint Anthony's School building and courtyard in Haldibari"
      />

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          {FACILITY_SHOWCASES.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <ImageMaskReveal
                    src={item.image}
                    alt={item.alt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[3/2] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                    imageClassName="object-cover object-top"
                    parallax={index % 2 === 0}
                  />
                </div>

                <AnimateReveal
                  stagger
                  className={`lg:col-span-6 space-y-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div
                    data-animate="item"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cream text-navy"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p
                    data-animate="item"
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted"
                  >
                    {item.eyebrow}
                  </p>
                  <h2
                    data-animate="item"
                    className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight"
                  >
                    {item.title}
                  </h2>
                  <p
                    data-animate="item"
                    className="text-[15px] sm:text-base leading-relaxed text-slate-body"
                  >
                    {item.description}
                  </p>
                </AnimateReveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Office Enquiry Note for Additional Campus Information */}
      <section className="bg-cream py-16 md:py-20 border-t border-cream-border/70">
        <AnimateReveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <SectionHeading
                eyebrow="See Campus In Person"
                title="Want to learn more about our facilities?"
                subtitle="Details on classroom sections, library resources, or student transport availability can be confirmed directly with our Haldibari school office during a campus visit."
              />
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
              >
                <span>Plan a visit</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-md border border-cream-border bg-white px-5 py-2.5 text-sm font-medium text-navy hover:border-navy/30 transition-colors"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Browse photo gallery</span>
              </Link>
            </div>
          </div>
        </AnimateReveal>
      </section>

      <CallToAction />
    </>
  );
}
