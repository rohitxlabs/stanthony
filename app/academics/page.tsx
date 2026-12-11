import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Compass, Cpu, FlaskConical, Palette, Trophy } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore the Nursery to Class XII academic philosophy, teaching methodology, curriculum departments, assessment approach, and co-curricular learning at Saint Anthony's School.",
};

const METHODOLOGY_PILLARS = [
  {
    icon: BookOpen,
    title: "Concept-First Clarity",
    description:
      "Structured daily instruction ensures learners grasp foundational ideas thoroughly before moving forward.",
  },
  {
    icon: FlaskConical,
    title: "Learning by Building",
    description:
      "Students turn classroom concepts into working models in biology, physics, commerce, and smart-city design.",
  },
  {
    icon: Compass,
    title: "Guided Mentorship",
    description:
      "Attentive teachers provide regular classroom feedback and encourage questions from every student.",
  },
];

const DEPARTMENTS = [
  "Mathematics",
  "Physics & Applied Mechanics",
  "Chemistry",
  "Biology & Life Sciences",
  "Computer Science",
  "AI & Robotics",
  "Commerce",
  "English & Political Science",
  "Art, Craft & Cultural Studies",
];

const STAGE_DETAILS = [
  {
    id: "early-years",
    eyebrow: "Nursery – UKG",
    title: "Early Years",
    description:
      "Warm, joyful routines build early literacy, number sense, motor coordination, and social confidence through stories, games, and creative expression.",
    highlights: [
      "Playful phonetics, language, and foundational numeracy",
      "Sensory activities, music, and early stage confidence",
      "Caring educator supervision in a welcoming environment",
    ],
    image: "/picture/164364.jpg",
    alt: "Young children engaging in a hands-on group learning activity",
  },
  {
    id: "primary",
    eyebrow: "Classes I – V",
    title: "Primary School",
    description:
      "Students transition into structured inquiry across languages, mathematics, environmental science, and computing — learning by observing and building.",
    highlights: [
      "Concept-first mathematics and reading comprehension",
      "Hands-on science models and collaborative group tasks",
      "Participation in house activities, sports, and art",
    ],
    image: "/picture/164361.jpg",
    alt: "Primary students demonstrating science models at a table",
  },
  {
    id: "high-school",
    eyebrow: "Classes VI – XII",
    title: "Middle & Senior School",
    description:
      "Focused preparation toward Class X and XII board milestones paired with real-world project exhibitions in science, robotics, computer programming, and commerce.",
    highlights: [
      "Subject depth across Sciences, Mathematics, Humanities, and Commerce",
      "Working model research showcased at INVENTIA 2.0",
      "Leadership through student anchoring, houses, and teamwork",
    ],
    image: "/picture/164346.jpg",
    alt: "Senior students presenting a Smart City working model",
  },
];

const COCURRICULAR = [
  {
    icon: Cpu,
    title: "INVENTIA 2.0 Academic Expo",
    description:
      "Departmental exhibitions featuring working models, robotics rovers, computer applications, and live drone demonstrations.",
  },
  {
    icon: Trophy,
    title: "Four-House Sports & Yoga",
    description:
      "Annual Sports Day track events, team sportsmanship, and morning yoga wellness demonstrations.",
  },
  {
    icon: Palette,
    title: "Stage Arts & Rangoli",
    description:
      "Classical dance, cultural tableaux, stage anchoring, festive ensembles, and outdoor floral rangoli artistry.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow={`Academics • ${SCHOOL_INFO.grades}`}
        title="Curious minds, strong foundations."
        subtitle="A thoughtful academic progression from Nursery to Class XII that pairs conceptual clarity with hands-on exploration."
        image="/picture/164352.jpg"
        imageAlt="Students presenting computer science projects at Saint Anthony's School"
      />

      {/* Academic Philosophy & Teaching Methodology */}
      <section className="bg-cream py-16 md:py-20 border-b border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="Philosophy & Methodology"
              title="How students learn at Saint Anthony's."
              subtitle="Our teaching blends steady classroom guidance with active project-based discovery so concepts stay meaningful."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {METHODOLOGY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-animate="item"
                    className="rounded-xl border border-cream-border bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cream text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-medium text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Learning Stages (Nursery to Class XII) */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          {STAGE_DETAILS.map((stage, idx) => (
            <div
              key={stage.id}
              id={stage.id}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ImageMaskReveal
                  src={stage.image}
                  alt={stage.alt}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/2] rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                  imageClassName="object-cover object-top"
                  parallax={idx === 0}
                />
              </div>

              <AnimateReveal
                stagger
                className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <p
                  data-animate="item"
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted"
                >
                  {stage.eyebrow}
                </p>
                <h2
                  data-animate="item"
                  className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight"
                >
                  {stage.title}
                </h2>
                <p
                  data-animate="item"
                  className="text-[15px] sm:text-base leading-relaxed text-slate-body"
                >
                  {stage.description}
                </p>
                <ul data-animate="item" className="pt-2 space-y-2.5">
                  {stage.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimateReveal>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum & Departmental Showcase */}
      <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <AnimateReveal>
                <SectionHeading
                  eyebrow="Curriculum & Departments"
                  title="Theory brought to life through working models."
                  subtitle="Across core academic streams showcased at INVENTIA 2.0, students connect classroom theory with tangible models and demonstrations."
                />
              </AnimateReveal>

              <AnimateReveal stagger>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {DEPARTMENTS.map((dept) => (
                    <div
                      key={dept}
                      data-animate="item"
                      className="rounded-lg border border-cream-border bg-white px-4 py-3 text-sm font-medium text-navy shadow-2xs transition-all hover:-translate-y-0.5 hover:border-navy/25"
                    >
                      {dept}
                    </div>
                  ))}
                </div>
              </AnimateReveal>

              <AnimateReveal>
                <div className="rounded-xl border border-cream-border bg-white p-5 space-y-2">
                  <h3 className="font-serif text-lg font-medium text-ink">
                    Assessment &amp; Evaluation
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-body">
                    Student progress is supported through steady classroom observation, periodic
                    written assessments, and practical project demonstrations. Detailed academic
                    schedules and evaluation guidelines are shared directly with parents by the
                    school office.
                  </p>
                </div>
              </AnimateReveal>

              <AnimateReveal>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href="/events?category=INVENTIA+2.0+Expo"
                    className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
                  >
                    <span>View INVENTIA 2.0 projects</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/admissions#enquiry"
                    className="inline-flex items-center gap-2 rounded-md border border-cream-border bg-white px-5 py-2.5 text-sm font-medium text-navy hover:border-navy/30 transition-colors"
                  >
                    <span>Admission enquiry</span>
                  </Link>
                </div>
              </AnimateReveal>
            </div>

            <div className="lg:col-span-5">
              <ImageMaskReveal
                src="/picture/164316.jpg"
                alt="Students presenting a detailed human cardiovascular system biology model"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[3/4] max-w-md mx-auto rounded-xl border border-cream-border shadow-[0_8px_28px_rgba(16,42,67,0.08)]"
                imageClassName="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Co-Curricular Learning */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="Beyond Textbooks"
              title="Co-curricular learning & student life."
              subtitle="Every academic year weaves together exhibitions, athletics, cultural arts, and student leadership."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {COCURRICULAR.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-animate="item"
                    className="rounded-xl border border-cream-border bg-cream/35 p-6 space-y-3"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-cream-border">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-ink">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-body">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </AnimateReveal>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
