import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy pb-20 pt-40 sm:pt-48">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,21,48,0.55),rgba(8,21,48,0.92)),repeating-linear-gradient(135deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_18px)]" />
      <div className="absolute -top-24 right-0 -z-10 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-10 -z-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl animate-blob [animation-delay:2s]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              {eyebrow}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
              {title}
            </h1>
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {subtitle}
              </p>
            </ScrollReveal>
          )}
          {children && (
            <ScrollReveal delay={0.24} className="mt-8">
              {children}
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
