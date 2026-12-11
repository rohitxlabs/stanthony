import { SplitTextReveal } from "@/components/motion/SplitTextReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
          light ? "text-gold" : "text-slate-muted"
        }`}
      >
        {eyebrow}
      </p>
      <SplitTextReveal
        as="h2"
        mode="words"
        text={title}
        className={`mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.14] tracking-tight ${
          light ? "text-white" : "text-ink"
        }`}
      />
      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${
            light ? "text-white/80" : "text-slate-body"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
