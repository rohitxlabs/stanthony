import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimateReveal } from "@/components/motion/AnimateReveal";
import { SectionHeading } from "@/components/SectionHeading";

interface CallToActionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CallToAction({
  eyebrow = "Your Child's Next Chapter",
  title = "Give your child the best start.",
  subtitle = "A place to feel known, to discover strengths, and to grow with confidence from Nursery to Class XII.",
  primaryLabel = "Explore admissions",
  primaryHref = "/admissions",
  secondaryLabel = "Contact school office",
  secondaryHref = "/contact",
}: CallToActionProps) {
  return (
    <section className="bg-navy text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateReveal stagger>
          <div data-animate="item">
            <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} light />
          </div>
          <div data-animate="item" className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy-ink shadow-sm hover:bg-gold-hover transition-all hover:-translate-y-0.5"
            >
              <span>{primaryLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="group inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </AnimateReveal>
      </div>
    </section>
  );
}
