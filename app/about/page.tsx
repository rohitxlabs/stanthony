import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import {
  DIFFERENCE_PILLARS,
  KEY_HIGHLIGHTS,
  SCHOOL_INFO,
  STUDENT_HOUSES,
} from "@/lib/school-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the heritage, vision, mission, Founder Secretary's message, leadership, four student houses, and educators of Saint Anthony's School, Devnagar, Haldibari Hat (Est. 2015).",
};

const CORE_OBJECTIVES = [
  "Cultivate strong foundational literacy, numeracy, and scientific curiosity from Nursery to Class XII.",
  "Encourage hands-on creativity and teamwork through academic expos such as INVENTIA 2.0.",
  "Build sportsmanship, house camaraderie, and resilience across athletics and stage arts.",
  "Foster empathy, discipline, and mutual respect among learners, teachers, and families.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About ${SCHOOL_INFO.shortName} • Est. ${SCHOOL_INFO.established}`}
        title="Rooted in values, growing with purpose."
        subtitle={`Serving families in ${SCHOOL_INFO.locationShort} from ${SCHOOL_INFO.grades} with a balanced commitment to academic strength, creativity, and character.`}
        image="/picture/164379.jpg"
        imageAlt="Faculty and students gathered in front of Saint Anthony's School at Devnagar"
      />

      {/* Verified Highlights Strip */}
      <section aria-label="School Snapshot" className="bg-navy text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <AnimateReveal stagger>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_HIGHLIGHTS.map((item) => (
                <div key={item.label} data-animate="item" className="space-y-1">
                  <AnimatedCounter
                    value={item.value}
                    className="font-serif text-3xl sm:text-4xl font-normal text-white"
                  />
                  <p className="text-xs sm:text-[13px] text-white/75">{item.label}</p>
                </div>
              ))}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Heritage & Educational Philosophy */}
      <section className="bg-white py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <AnimateReveal stagger className="lg:col-span-6 space-y-5">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="History & Educational Philosophy"
                  title="Learning that shapes both mind and heart."
                />
              </div>
              <p data-animate="item" className="text-[15px] sm:text-base leading-relaxed text-slate-body">
                Established in {SCHOOL_INFO.established}, {SCHOOL_INFO.name} at{" "}
                {SCHOOL_INFO.locationShort} guides students from their earliest steps in Nursery
                through Class XII. Across sunlit classroom wings, courtyard gatherings, and working
                model exhibitions, learners are encouraged to question thoughtfully and take pride in
                their effort.
              </p>
              <p data-animate="item" className="text-[15px] sm:text-base leading-relaxed text-slate-body">
                Our guiding motto —{" "}
                <span className="font-semibold text-navy">Learn • Grow • Inspire</span> — bridges
                rigorous classroom academics with practical exploration, four-house athletics, and
                cultural traditions.
              </p>
              <div data-animate="item" className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/academics"
                  className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
                >
                  <span>Explore academics</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 rounded-md border border-cream-border px-5 py-2.5 text-sm font-medium text-navy hover:border-navy/30 transition-colors"
                >
                  <span>See school events</span>
                </Link>
              </div>
            </AnimateReveal>

            <div className="lg:col-span-6">
              <ImageMaskReveal
                src="/picture/164324.jpg"
                alt="School leadership and guests lighting the ceremonial lamp on stage"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[3/2] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                imageClassName="object-cover object-top"
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Secretary's Message & School Leadership */}
      <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <ImageMaskReveal
                src="/picture/principal.jpg"
                alt="Founder Secretary of Saint Anthony's School at her desk in Devnagar"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[4/3] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                imageClassName="object-cover object-center"
              />
            </div>

            <AnimateReveal stagger className="lg:col-span-7 space-y-5">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="Founder Secretary's Message & Leadership"
                  title="Every child is known, encouraged, and guided."
                />
              </div>
              <blockquote
                data-animate="item"
                className="font-serif text-xl sm:text-2xl leading-[1.38] text-navy-ink border-l-2 border-gold pl-5 py-1"
              >
                &ldquo;Education is at its best when every student feels safe to ask questions,
                supported to discover their strengths, and inspired to serve others with
                kindness.&rdquo;
              </blockquote>
              <p data-animate="item" className="text-[15px] sm:text-base leading-relaxed text-slate-body">
                Our leadership team and senior educators work closely with families across{" "}
                {SCHOOL_INFO.locationShort} to uphold high standards of classroom instruction,
                thoughtful mentorship, and vibrant co-curricular participation.
              </p>
              <p
                data-animate="item"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-muted"
              >
                Founder Secretary &amp; School Leadership • {SCHOOL_INFO.name} (Editable Leadership Profile)
              </p>
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values & Objectives */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="Vision, Mission & Objectives"
              title="Guiding every learner to thrive."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-cream/35 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-cream-border">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink">Our Vision</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                  To nurture inquisitive, compassionate, and capable young citizens equipped for
                  lifelong learning and meaningful contribution.
                </p>
              </div>

              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-cream/35 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-cream-border">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink">Our Mission</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                  To pair strong academic foundations from Nursery to Class XII with hands-on
                  experimentation, athletics, and cultural expression.
                </p>
              </div>

              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-cream/35 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-cream-border">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink">Our Values</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                  Respect, intellectual honesty, personal responsibility, and joyful participation
                  in school community life.
                </p>
              </div>
            </div>
          </AnimateReveal>

          <AnimateReveal>
            <div className="mt-10 rounded-2xl border border-cream-border bg-cream/40 p-7 sm:p-9">
              <h3 className="font-serif text-2xl font-normal text-ink">Core School Objectives</h3>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {CORE_OBJECTIVES.map((obj) => (
                  <div key={obj} className="flex items-start gap-3 text-sm text-slate-body leading-relaxed">
                    <Check className="h-4 w-4 text-navy shrink-0 mt-1" aria-hidden="true" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Why Choose Our School */}
      <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="Why Choose Saint Anthony's"
              title="Small moments. Lifelong impact."
              subtitle="Six pillars shaping everyday student life from Nursery through Class XII."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DIFFERENCE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  data-animate="item"
                  className="rounded-xl border border-cream-border bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="font-serif text-sm text-gold-muted">0{idx + 1}</span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-body">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Four Houses */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ImageMaskReveal
                src="/picture/164343.jpg"
                alt="House representatives wearing St. Patrick, St. Francis, St. Thomas, and St. Teresa sashes"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[3/2] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                imageClassName="object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <AnimateReveal>
                <SectionHeading
                  eyebrow="Student House System"
                  title="Four houses, one spirited community."
                  subtitle="Every student belongs to one of four school houses, building teamwork across Annual Sports, cultural showcases, and campus leadership."
                />
              </AnimateReveal>

              <AnimateReveal stagger>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {STUDENT_HOUSES.map((house) => (
                    <div
                      key={house.name}
                      data-animate="item"
                      className="rounded-xl border border-cream-border bg-cream/40 p-5 transition-colors hover:bg-cream/70"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3.5 w-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: house.swatch }}
                          aria-hidden="true"
                        />
                        <h3 className="font-serif text-lg font-medium text-ink">{house.name}</h3>
                      </div>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
                        {house.colorName}
                      </p>
                      <p className="mt-2 text-sm text-slate-body leading-relaxed">
                        {house.description}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimateReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty & Staff Portrait */}
      <section className="bg-cream py-16 md:py-24 border-t border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <AnimateReveal stagger className="lg:col-span-5 space-y-4">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="Our Educators"
                  title="Guided by dedicated teachers and staff."
                  subtitle="Our faculty team works side by side with students inside classrooms, project booths, stage rehearsals, and sports fields."
                />
              </div>
              <div data-animate="item" className="pt-2">
                <Link
                  href="/admissions#enquiry"
                  className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
                >
                  <span>Enquire about admissions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </AnimateReveal>

            <div className="lg:col-span-7">
              <ImageMaskReveal
                src="/picture/164332.jpg"
                alt="Teachers and staff of Saint Anthony's School gathered at Annual Sports"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[3/2] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                imageClassName="object-cover object-top"
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
