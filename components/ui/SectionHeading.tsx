import { cn } from "@/lib/utils";
import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <ScrollReveal>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
          {eyebrow}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={0.08}>
        <h2 className={cn("mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl", dark ? "text-white" : "text-navy")}>
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.16}>
          <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-white/70" : "text-ink-muted")}>
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
