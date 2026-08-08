"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ui/ScrollReveal";

export default function CTA() {
  return (
    <section className="relative bg-white py-4">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-center shadow-card sm:px-16">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl animate-float" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl animate-float" />

            <h2 className="relative font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready To Get Started?
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-base text-white/70">
              Post your project free, compare proposals from verified trades, and pay
              only when the work is done to your standard.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/post-a-project" className="group relative flex animate-pulseGlow items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-7 py-3.5 text-sm font-bold text-navy transition-transform hover:scale-110">
                Post a Project <ArrowRight size={16} />
                <span className="absolute top-0 left-0 h-full w-1/3 -skew-x-12 bg-white/40 opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
              </Link>
              <Link href="/ask-community" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-110 hover:border-amber-400/60 hover:bg-white/5">
                Join as a Tradesperson
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
