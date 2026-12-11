import type { Metadata } from "next";
import { CalendarClock, Check, ClipboardCheck, FileText, School, UserCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { FAQSection, type FAQItem } from "@/components/FAQSection";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { AdmissionsEnquiryForm } from "@/components/AdmissionsEnquiryForm";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions information, process, eligibility, documents, FAQs, and enquiry form for Nursery to Class XII at Saint Anthony's School, Devnagar, Haldibari Hat.",
};

const ADMISSION_STEPS = [
  {
    icon: FileText,
    step: "Step 01",
    title: "Submit Enquiry",
    description:
      "Share your child's details and target class (Nursery to Class XII) via the enquiry form or at the campus office.",
  },
  {
    icon: School,
    step: "Step 02",
    title: "Campus Visit & Interaction",
    description:
      "Meet our educators at Devnagar, tour learning spaces, and complete an age-appropriate student interaction.",
  },
  {
    icon: ClipboardCheck,
    step: "Step 03",
    title: "Document Verification",
    description:
      "Provide birth certificate, prior academic records (where applicable), and passport photographs at the office.",
  },
  {
    icon: UserCheck,
    step: "Step 04",
    title: "Enrollment Confirmation",
    description:
      "Complete registration formalities and welcome your child into one of our four school houses.",
  },
];

const REQUIRED_DOCUMENTS = [
  "Official Birth Certificate of the student (photocopy & original for verification)",
  "Recent passport-size photographs of the student and parents/guardians",
  "Previous school progress report and Transfer Certificate (for Class I to XII transfers)",
  "Parent / Guardian residential and identity verification documents",
];

const ADMISSION_FAQS: FAQItem[] = [
  {
    question: "Which classes are offered at Saint Anthony's School?",
    answer:
      "Saint Anthony's School at Devnagar, Haldibari Hat offers schooling from Nursery through Class XII across Early Years, Primary, and Middle & Senior School stages.",
  },
  {
    question: "How can parents confirm admission dates, age eligibility, and fee details?",
    answer:
      "Exact admission schedules, age eligibility cut-offs per grade, and applicable fee structures are confirmed directly by our campus office so families receive accurate, up-to-date guidance.",
  },
  {
    question: "Can families visit the Devnagar campus before applying?",
    answer:
      "Yes. Parents are welcome to arrange a visit through the enquiry form below or via our Contact page to tour our campus and meet our faculty.",
  },
  {
    question: "How are co-curricular activities integrated into student life?",
    answer:
      "Students belong to four houses (St. Patrick, St. Francis, St. Thomas, and St. Teresa) and participate in Annual Sports, INVENTIA 2.0 working model exhibitions, stage arts, and celebrations.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow={`Admissions • ${SCHOOL_INFO.grades}`}
        title="Begin a thoughtful educational journey."
        subtitle={`We welcome families seeking a caring, disciplined, and curious learning community in ${SCHOOL_INFO.locationShort}.`}
        image="/picture/164348.jpg"
        imageAlt="Educator and student at the INVENTIA 2.0 entrance arch at Saint Anthony's School"
      />

      {/* Admission Process Steps */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <SectionHeading
              eyebrow="How To Apply"
              title="A clear, welcoming admission process."
              subtitle="Designed to help parents understand our curriculum, meet our faculty, and settle children smoothly."
            />
          </AnimateReveal>

          <AnimateReveal stagger>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ADMISSION_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    data-animate="item"
                    className="rounded-xl border border-cream-border bg-cream/40 p-6 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-cream-border">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-muted">
                        {item.step}
                      </span>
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

      {/* Eligibility, Documents & Fee Guidance */}
      <section className="bg-cream py-16 md:py-24 border-y border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <AnimateReveal stagger className="lg:col-span-7 space-y-6">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="Eligibility & Checklist"
                  title="Preparing your application."
                  subtitle="Helpful guidelines before visiting the Devnagar admissions office."
                />
              </div>

              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-white p-6 sm:p-7 space-y-4"
              >
                <h3 className="font-serif text-xl font-medium text-ink">Required Documents</h3>
                <ul className="space-y-3">
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-body"
                    >
                      <Check className="h-4 w-4 text-navy shrink-0 mt-1" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateReveal>

            <AnimateReveal delay={0.08} className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-cream-border bg-white p-6 sm:p-7 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cream text-navy">
                  <CalendarClock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  Eligibility, Dates &amp; Fee Information
                </h3>
                <p className="text-sm leading-relaxed text-slate-body">
                  Admissions are open across <span className="font-semibold text-ink">Nursery to Class XII</span>{" "}
                  subject to seat availability and age-appropriate interaction.
                </p>
                <p className="text-sm leading-relaxed text-slate-body">
                  To ensure accuracy, official admission calendars, age criteria, and class-wise
                  fee schedules are provided directly by the school admissions desk at{" "}
                  {SCHOOL_INFO.locationShort}.
                </p>
              </div>
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section
        id="enquiry"
        className="scroll-mt-28 bg-white py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <AnimateReveal>
                <SectionHeading
                  eyebrow="Admission Enquiry Form"
                  title="Enquire for Nursery to Class XII."
                  subtitle="Complete the form to register your interest and prepare for your campus interaction."
                />
              </AnimateReveal>

              <ImageMaskReveal
                src="/picture/164335.jpg"
                alt="Primary students receiving awards on the Annual Sports podium"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[3/2] rounded-xl border border-cream-border shadow-sm"
                imageClassName="object-cover object-top"
              />
            </div>

            <AnimateReveal delay={0.1} className="lg:col-span-7">
              <AdmissionsEnquiryForm />
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* Admissions FAQ */}
      <section className="bg-cream py-16 md:py-24 border-t border-cream-border/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <div className="mb-10">
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Answers for prospective families."
                subtitle="Common questions regarding classes, campus visits, and student life."
              />
            </div>
          </AnimateReveal>
          <AnimateReveal>
            <FAQSection items={ADMISSION_FAQS} />
          </AnimateReveal>
        </div>
      </section>

      <CallToAction
        eyebrow="Visit Saint Anthony's School"
        title="Experience our Devnagar campus first-hand."
        subtitle="Explore upcoming events, browse our campus gallery, or reach out to our office."
        primaryLabel="Contact school office"
        primaryHref="/contact"
        secondaryLabel="Explore school events"
        secondaryHref="/events"
      />
    </>
  );
}
