"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import schoolLogo from "@/public/picture/hdb logo.jpeg";
import { NAV_ITEMS, SCHOOL_INFO } from "@/lib/school-data";
import { gsap, MOTION_TOKENS, useIsomorphicLayoutEffect } from "@/lib/gsap";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};
        const items = footer.querySelectorAll<HTMLElement>("[data-footer-item]");
        if (items.length === 0) return;

        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0 });
          return;
        }

        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: MOTION_TOKENS.easeOut,
            clearProps: "transform",
            scrollTrigger: {
              trigger: footer,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-navy text-white border-t border-gold-muted/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div data-footer-item className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-14 w-12 items-center justify-center rounded-xl bg-white p-1.5 border border-gold/40 shadow-sm shrink-0">
                <Image
                  src={schoolLogo}
                  alt="Saint Anthony's School, Haldibari official crest"
                  className="h-full w-auto object-contain"
                />
              </span>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-white">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                  {SCHOOL_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Established in {SCHOOL_INFO.established} at {SCHOOL_INFO.locationShort}. Nurturing
              curiosity, character, and confident learners from {SCHOOL_INFO.grades}.
            </p>
            <p className="text-xs text-white/60 max-w-sm leading-relaxed">
              Campus photographs featured across this site capture real academic expos, sports meets,
              and cultural celebrations at {SCHOOL_INFO.name}.
            </p>
          </div>

          {/* Quick Links Column */}
          <div data-footer-item className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Explore {SCHOOL_INFO.shortName}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.filter((item) => item.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-gold transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Visit Column */}
          <div data-footer-item className="md:col-span-4 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Let&apos;s Start a Conversation
            </h3>
            <div className="space-y-2.5 text-sm text-white/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_INFO.addressLine}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-white/75">{SCHOOL_INFO.phonePlaceholder}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-white/75">{SCHOOL_INFO.emailPlaceholder}</span>
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink transition-all hover:bg-gold-hover"
              >
                <span>Plan your visit</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Row */}
        <div
          data-footer-item
          className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65"
        >
          <p>
            &copy; 2026 {SCHOOL_INFO.name}, {SCHOOL_INFO.locationShort}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>

          <div className="flex items-center gap-5">
            <Link href="/admissions" className="hover:text-white transition-colors">
              Admissions Info
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Campus Office
            </Link>
          </div>
        </div>

        {/* Developer Credit */}
        <div
          data-footer-item
          className="mt-6 pt-5 border-t border-white/10 text-center text-xs text-white/60"
        >
          Developed by{" "}
          <a
            href="https://rs21rohit.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold hover:text-white underline underline-offset-4 decoration-gold/40 hover:decoration-white transition-colors"
          >
            Rohit Singh
          </a>
        </div>
      </div>
    </footer>
  );
}
