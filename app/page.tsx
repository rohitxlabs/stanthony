import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Cpu,
  GraduationCap,
  Heart,
  Monitor,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { HeroEntrance } from "@/components/HeroEntrance";
import {
  ACADEMIC_STAGES,
  DIFFERENCE_PILLARS,
  KEY_HIGHLIGHTS,
  SCHOOL_INFO,
} from "@/lib/school-data";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { HorizontalEventsShowcase } from "@/components/HorizontalEventsShowcase";
import { HomeGalleryPreview } from "@/components/HomeGalleryPreview";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { AdmissionsEnquiryForm } from "@/components/AdmissionsEnquiryForm";

function PillarIcon({ kind }: { kind: (typeof DIFFERENCE_PILLARS)[number]["icon"] }) {
  const cls = "h-5 w-5 text-navy";
  switch (kind) {
    case "heart":
      return <Heart className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "trophy":
      return <Trophy className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "cap":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <>
      {/* 1. Cinematic Scroll-Driven Campus Entrance Hero */}
      <HeroEntrance />

      {/* 2. Navy Key Highlights Band with Verified Scroll-Triggered Counters */}
      <section aria-label="School Highlights" className="bg-navy text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <AnimateReveal stagger>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
              {KEY_HIGHLIGHTS.map((item) => (
                <div key={item.label} data-animate="item" className="space-y-1.5">
                  <AnimatedCounter
                    value={item.value}
                    className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white"
                  />
                  <p className="text-xs sm:text-[13px] text-white/75 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* 3. About / Leadership Layered Asymmetric Editorial Story */}
      <section id="welcome" className="scroll-mt-28 bg-white py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Layered Asymmetric Dual-Photo Composition */}
            <div className="lg:col-span-6 relative pb-0 md:pb-12">
              <ImageMaskReveal
                src="/picture/principal.jpg"
                alt="Founder Secretary of Saint Anthony's School at her desk in Devnagar"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] rounded-xl border border-cream-border shadow-[0_14px_38px_rgba(16,42,67,0.1)]"
                imageClassName="object-cover object-center"
                parallax
              />
              <div className="hidden md:block absolute -bottom-2 right-0 lg:-right-6 w-[46%] z-10">
                <ImageMaskReveal
                  src="/picture/164379.jpg"
                  alt="Faculty, leadership, and students gathered at the Devnagar campus courtyard"
                  sizes="25vw"
                  className="aspect-[3/2] rounded-xl border-4 border-white shadow-[0_18px_40px_rgba(16,42,67,0.16)]"
                  imageClassName="object-cover object-top"
                />
              </div>
            </div>

            <AnimateReveal stagger className="lg:col-span-6 space-y-5 lg:pl-4">
              <p
                data-animate="item"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted"
              >
                A Message From Our Founder Secretary
              </p>
              <SplitTextReveal
                as="h2"
                mode="words"
                text="Every child matters. Every possibility counts."
                className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] tracking-tight text-ink"
              />
              <p
                data-animate="item"
                className="text-[15px] sm:text-base leading-relaxed text-slate-body"
              >
                Welcome to {SCHOOL_INFO.name}, {SCHOOL_INFO.locationShort}. Since{" "}
                {SCHOOL_INFO.established}, our campus has been built around a simple conviction:
                education should nurture both the mind and the heart, helping each student grow
                from Nursery through Class XII with confidence and integrity.
              </p>
              <blockquote
                data-animate="item"
                className="font-serif text-xl sm:text-2xl leading-[1.38] text-navy-ink border-l-2 border-gold pl-5 py-1"
              >
                &ldquo;When children feel valued and encouraged, they find the courage to ask
                questions, explore their talents, and achieve more than they imagined.&rdquo;
              </blockquote>
              <p
                data-animate="item"
                className="text-[15px] sm:text-base leading-relaxed text-slate-body"
              >
                Together with parents, our teachers build a caring environment where classroom
                academics, hands-on innovation, sports, and cultural values grow side by side.
              </p>
              <p
                data-animate="item"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted pt-1"
              >
                Founder Secretary • {SCHOOL_INFO.shortName} • {SCHOOL_INFO.locationShort}
              </p>
              <div data-animate="item" className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink shadow-xs hover:bg-gold-hover transition-all hover:-translate-y-0.5"
                >
                  <span>Our story &amp; heritage</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us — Asymmetric Architectural Split */}
      <section className="relative bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <AnimateReveal stagger className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="The Saint Anthony's Difference"
                  title="Small moments. Lifelong impact."
                  subtitle="Everything we do begins with your child's wellbeing, curiosity, and character."
                />
              </div>
              <div
                data-animate="item"
                className="pt-4 border-t border-cream-border grid grid-cols-2 gap-6"
              >
                <div>
                  <AnimatedCounter
                    value="2015"
                    className="font-serif text-3xl text-navy font-normal"
                  />
                  <p className="mt-1 text-xs text-slate-muted">Year established</p>
                </div>
                <div>
                  <AnimatedCounter
                    value="4 Houses"
                    className="font-serif text-3xl text-navy font-normal"
                  />
                  <p className="mt-1 text-xs text-slate-muted">Active student houses</p>
                </div>
              </div>
            </AnimateReveal>

            <AnimateReveal stagger className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                {DIFFERENCE_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    data-animate="item"
                    className="group rounded-xl border border-cream-border bg-white/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-navy/20 hover:shadow-[0_10px_28px_rgba(16,42,67,0.07)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cream text-navy transition-colors group-hover:bg-navy group-hover:text-gold">
                        <PillarIcon kind={pillar.icon} />
                      </span>
                      <span className="font-serif text-sm text-slate-muted">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* 5. Academics / Learning Stages */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="A Journey For Every Age"
              title="Growing together, every step of the way."
              subtitle="Structured academic progression from Nursery through Class XII, combining foundational mastery with hands-on inquiry."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACADEMIC_STAGES.map((stage) => (
                <article
                  key={stage.id}
                  data-animate="item"
                  className="group flex flex-col rounded-xl border border-cream-border bg-white p-4 shadow-[0_2px_16px_rgba(16,42,67,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_14px_34px_rgba(16,42,67,0.09)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                        stage.objectPosition === "top" ? "object-top" : "object-center"
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-5 pb-2 px-1">
                    <h3 className="font-serif text-[22px] font-medium text-ink">
                      {stage.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-body">
                      {stage.subtitle}
                    </p>
                    <div className="mt-5">
                      <Link
                        href={stage.href}
                        className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-xs sm:text-[13px] font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
                      >
                        <span>Discover more</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* 6. Campus & Facilities — Asymmetric Editorial Image Grid */}
      <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Our Campus"
                title="Space for every kind of brilliance."
                subtitle="Authentic spaces across Devnagar where academics, digital projects, robotics, and sports come together."
              />
              <Link
                href="/facilities"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors shrink-0"
              >
                <span>Explore all facilities</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </AnimateReveal>

          {/* Asymmetric Editorial Grid (7/5 then 5/7) */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Primary Campus Panel */}
            <Link
              href="/facilities"
              className="group lg:col-span-7 relative overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm"
            >
              <ImageMaskReveal
                src="/picture/164381.jpg"
                alt="Students and guests gathered in the Saint Anthony's School courtyard in Devnagar"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[16/10] lg:h-[380px] rounded-none border-0 shadow-none"
                imageClassName="object-cover object-top"
                parallax
              />
              <div className="p-6 sm:p-7 flex flex-col justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-muted">
                  Devnagar Campus &amp; Courtyard
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                  Classrooms, open courtyard, and central stage
                </h3>
                <p className="mt-2 text-sm text-slate-body leading-relaxed">
                  Multi-story classroom wings opening onto the courtyard where exhibitions,
                  assemblies, and cultural events gather the entire school.
                </p>
              </div>
            </Link>

            {/* Right Upper Panel: Computer & Digital Learning */}
            <Link
              href="/facilities#computing"
              className="group lg:col-span-5 relative overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm flex flex-col"
            >
              <ImageMaskReveal
                src="/picture/164352.jpg"
                alt="Students presenting software and computing projects at the Department of Computer booth"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[16/10] lg:h-[260px] rounded-none border-0 shadow-none"
                imageClassName="object-cover object-top"
              />
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-cream text-navy mb-3">
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Computer &amp; Digital Learning
                </h3>
                <p className="mt-2 text-sm text-slate-body leading-relaxed">
                  Hands-on computing projects, multimedia stations, and student software showcases.
                </p>
              </div>
            </Link>

            {/* Lower Left Panel: Science & Robotics */}
            <Link
              href="/facilities#innovation"
              className="group lg:col-span-5 relative overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm flex flex-col"
            >
              <ImageMaskReveal
                src="/picture/164349.jpg"
                alt="Students testing a custom motorized robot on the campus courtyard track"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[16/10] lg:h-[250px] rounded-none border-0 shadow-none"
                imageClassName="object-cover object-center"
              />
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-cream text-navy mb-3">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Science, AI &amp; Robotics
                </h3>
                <p className="mt-2 text-sm text-slate-body leading-relaxed">
                  Working prototypes in biology, smart cities, robotics rovers, and aerial drones.
                </p>
              </div>
            </Link>

            {/* Lower Right Panel: Sports Court & Outdoor Grounds */}
            <Link
              href="/facilities#sports"
              className="group lg:col-span-7 relative overflow-hidden rounded-2xl border border-cream-border bg-white shadow-sm flex flex-col"
            >
              <ImageMaskReveal
                src="/picture/164366.jpg"
                alt="Students demonstrating a water-rocket launcher on the outdoor painted sports court"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[16/10] lg:h-[250px] rounded-none border-0 shadow-none"
                imageClassName="object-cover object-center"
              />
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-cream text-navy mb-3">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Outdoor Sports Court &amp; Athletic Grounds
                </h3>
                <p className="mt-2 text-sm text-slate-body leading-relaxed">
                  Dedicated sports courts and open grounds hosting Annual Sports Day, four-house
                  meets, and outdoor science demonstrations.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Immersive Horizontal Scroll Storytelling Events Showcase */}
      <HorizontalEventsShowcase />

      {/* 8. Masonry Event Photo Showcase + Full-Screen Lightbox */}
      <HomeGalleryPreview />

      {/* 9. Testimonials Carousel */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <TestimonialsCarousel />
          </AnimateReveal>
        </div>
      </section>

      {/* 10. Admissions Enquiry Section */}
      <section className="bg-cream py-16 md:py-24 border-t border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <AnimateReveal stagger className="lg:col-span-5 space-y-5">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="Admissions Enquiry"
                  title="Begin your child's journey with us."
                  subtitle={`Welcoming applications from ${SCHOOL_INFO.grades} at ${SCHOOL_INFO.locationShort}. Share your details to receive guidance from our admissions desk.`}
                />
              </div>
              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-white p-5 space-y-3 text-sm text-slate-body"
              >
                <p className="font-semibold text-navy">What happens next</p>
                <ul className="space-y-2 list-disc list-inside text-[13px] leading-relaxed">
                  <li>Submit your child&apos;s grade interest and contact details.</li>
                  <li>Schedule a visit to our Devnagar campus and learning spaces.</li>
                  <li>Complete registration and age-appropriate interaction.</li>
                </ul>
              </div>
            </AnimateReveal>

            <AnimateReveal delay={0.1} className="lg:col-span-7">
              <AdmissionsEnquiryForm compact />
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* 11. Bottom Navy CTA Band */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal stagger>
            <div data-animate="item">
              <SectionHeading
                eyebrow="Your Child's Next Chapter"
                title="Give your child the best start."
                subtitle="A place to feel known, to discover strengths, and to grow with confidence."
                light
              />
            </div>
            <div data-animate="item" className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy-ink shadow-sm hover:bg-gold-hover transition-all hover:-translate-y-0.5"
              >
                <span>Explore admissions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/events"
                className="group inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                <span>Explore school events</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </AnimateReveal>
        </div>
      </section>
    </>
  );
}
