import { type ReactNode } from "react";
import { AnimateReveal } from "@/components/motion/AnimateReveal";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  return <AnimateReveal className={className}>{children}</AnimateReveal>;
}
