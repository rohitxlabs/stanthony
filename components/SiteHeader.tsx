"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import schoolLogo from "@/public/picture/hdb logo.jpeg";
import { NAV_ITEMS, SCHOOL_INFO } from "@/lib/school-data";
import { useIntroNav } from "@/components/IntroNavContext";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

export function SiteHeader() {
  const pathname = usePathname();
  const { navRevealed } = useIntroNav();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const showHeader = !isHome || navRevealed;

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (!href.includes("#") && typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      aria-hidden={!showHeader}
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 w-full bg-white/95 backdrop-blur-md border-b border-cream-border transition-all duration-500 ease-out ${
        showHeader
          ? "opacity-100 translate-y-0 pointer-events-auto visible"
          : "opacity-0 -translate-y-4 pointer-events-none invisible"
      }`}
    >
      {/* Top Utility Bar */}
      <div className="bg-navy-deep text-white/90 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <p className="tracking-wide text-white/85">
            A world of possibility. A community of belonging.
          </p>
          <p className="hidden sm:block text-white/75 tracking-wide">
            {SCHOOL_INFO.locationShort} • Nursery to Class XII • Est. {SCHOOL_INFO.established}
          </p>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            tabIndex={showHeader ? undefined : -1}
            className="flex items-center gap-3 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy rounded-md"
          >
            <span className="flex h-11 w-10 items-center justify-center shrink-0">
              <Image
                src={schoolLogo}
                alt="Saint Anthony's School, Haldibari official crest"
                className="h-11 w-auto object-contain"
                preload
              />
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-medium tracking-tight text-navy-ink leading-tight">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] text-gold-muted uppercase">
                {SCHOOL_INFO.tagline}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  tabIndex={showHeader ? undefined : -1}
                  className={`relative px-3 py-2 text-[13px] font-medium rounded-md transition-colors after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[1.5px] after:bg-navy after:origin-left after:transition-transform after:duration-300 ${
                    active
                      ? "text-navy bg-cream after:scale-x-100"
                      : "text-slate-body hover:text-navy hover:bg-cream/60 after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/admissions#enquiry"
              tabIndex={showHeader ? undefined : -1}
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-[13px] font-semibold text-navy-ink shadow-xs transition-all hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <span>Apply now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              tabIndex={showHeader ? undefined : -1}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-cream-border text-navy hover:bg-cream transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && showHeader && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-cream-border bg-white px-4 py-4 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-cream text-navy font-semibold"
                      : "text-slate-body hover:bg-cream/60 hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-cream-border">
              <Link
                href="/admissions#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-navy-ink hover:bg-gold-hover transition-colors"
              >
                <span>Apply for admission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
      <ScrollProgressBar />
    </header>
  );
}
