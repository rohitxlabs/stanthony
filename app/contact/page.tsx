import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Globe, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CallToAction } from "@/components/CallToAction";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { ContactForm } from "@/components/ContactForm";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Saint Anthony's School at Devnagar, Haldibari Hat or request a campus visit.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Campus Visit"
        title="We welcome your family to Devnagar."
        subtitle="Reach out with questions regarding admissions, academics, or arranging a guided visit to our school."
        image="/picture/164378.jpg"
        imageAlt="Faculty and students gathered in front of Saint Anthony's School, Devnagar"
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <AnimateReveal stagger className="lg:col-span-5 space-y-6">
              <div data-animate="item">
                <SectionHeading
                  eyebrow="School Office"
                  title="Let's start a conversation."
                  subtitle="Visit the campus office in Devnagar, Haldibari Hat or send a message using the form."
                />
              </div>

              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-white p-6 space-y-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Campus Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{SCHOOL_INFO.name}</p>
                    <p className="text-sm text-slate-body">{SCHOOL_INFO.locationShort}</p>
                    <p className="text-xs text-slate-muted mt-0.5">
                      Classes {SCHOOL_INFO.grades} • Est. {SCHOOL_INFO.established}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Office Hours
                    </p>
                    <p className="mt-1 text-sm text-slate-body">{SCHOOL_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Phone
                    </p>
                    <p className="mt-1 text-sm text-slate-body">{SCHOOL_INFO.phonePlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Email
                    </p>
                    <p className="mt-1 text-sm text-slate-body">{SCHOOL_INFO.emailPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-cream-border">
                  <Globe className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Official Channels
                    </p>
                    <p className="mt-1 text-xs text-slate-body leading-relaxed">
                      Official social media handles and direct office numbers can be connected here
                      once verified by the school administration.
                    </p>
                  </div>
                </div>
              </div>

              {/* Campus Directions & Admissions Quick Link */}
              <div
                data-animate="item"
                className="rounded-xl border border-cream-border bg-white p-6 space-y-3 shadow-xs"
              >
                <div className="flex items-center gap-2.5 text-navy">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-medium text-ink">
                    Directions &amp; Campus Map
                  </h3>
                </div>
                <p className="text-sm text-slate-body leading-relaxed">
                  Located at <span className="font-medium text-ink">{SCHOOL_INFO.locationShort}</span>.
                  Use the interactive map below for directions to St. Anthony&apos;s School.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#campus-map"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold-muted transition-colors"
                  >
                    <span>Jump to campus map</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href="/admissions#enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-body hover:text-navy transition-colors"
                  >
                    <span>Go to Admission Enquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </AnimateReveal>

            <AnimateReveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </AnimateReveal>
          </div>
        </div>
      </section>

      {/* Interactive Google Maps Campus Location */}
      <section id="campus-map" className="scroll-mt-28 bg-white py-16 md:py-20 border-t border-cream-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateReveal>
            <div className="mb-8">
              <SectionHeading
                eyebrow="Campus Location"
                title="Find St. Anthony's School on the map."
                subtitle="Plan your route to our campus in Devnagar, Haldibari Hat."
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-cream-border bg-cream/30 shadow-[0_8px_28px_rgba(16,42,67,0.06)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.0962667158283!2d88.69020678284153!3d26.517028217401425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e47bf248759ef1%3A0xda5f0f3392082e98!2sSt.%20Anthony's%20School!5e0!3m2!1sen!2sin!4v1796968857432!5m2!1sen!2sin"
                title="Google Map showing St. Anthony's School location"
                className="w-full h-[340px] sm:h-[420px] lg:h-[460px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </AnimateReveal>
        </div>
      </section>

      <CallToAction
        eyebrow="Admissions Open"
        title="Considering Saint Anthony's for your child?"
        subtitle="Review our Nursery to Class XII admission process, required documents, and FAQs."
        primaryLabel="View admissions"
        primaryHref="/admissions"
        secondaryLabel="Browse school gallery"
        secondaryHref="/gallery"
      />
    </>
  );
}
