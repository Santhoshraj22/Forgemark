"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle2, ArrowRight, Star } from "lucide-react";
import ScrollReveal from "./ui/ScrollReveal";

const rotating = ["Right Tradesperson", "Remnant Slabs", "Verified Roofer", "Best Local Quote"];

export default function Hero() {
  const [word, setWord] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % rotating.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-navy pb-20 pt-40 sm:pt-48">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="https://picsum.photos/seed/hero-build/1600/900"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70"
        aria-hidden="true"
      >
        <source src="https://assets.mixkit.co/videos/31473/31473-360.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,21,48,0.55),rgba(8,21,48,0.92)),repeating-linear-gradient(135deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_18px)]" />
      <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-amber-400/25 blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute left-1/3 top-10 -z-10 h-56 w-56 rounded-full bg-white/5 blur-3xl animate-blob [animation-delay:4s]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <ScrollReveal>
            <span className="inline-flex animate-pulseGlow items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
              Find Local Trusted Tradespeople In Minutes
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-white sm:text-6xl">
              We Find You The{" "}
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-size-200 bg-clip-text text-transparent animate-gradientShift"
              >
                {rotating[word]}
              </motion.span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.16}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Post your project, get matched with verified local professionals, and
              pay safely with a transparent, milestone-secured bidding system.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.24} className="mt-9 max-w-2xl">
          <form
            role="search"
            aria-label="Search for a tradesperson"
            className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-card sm:flex-row sm:items-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
              <Search size={18} className="shrink-0 text-navy/50" />
              <input
                type="text"
                placeholder="I want to find local roofers, electricians..."
                className="w-full bg-transparent text-sm text-navy placeholder:text-ink-faint focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-bold text-navy transition-transform hover:scale-[1.02]"
            >
              Search
              <ArrowRight size={15} />
              <span className="absolute top-0 left-0 h-full w-1/3 -skew-x-12 bg-white/40 opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
            </button>
          </form>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/70">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-amber-400" /> 200K+ Trusted Traders</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-amber-400" /> Transparent Bidding System</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-amber-400" /> 11K Monthly Active Users</span>
          </div>
        </ScrollReveal>
      </div>

      <div className="pointer-events-none absolute right-6 top-40 hidden lg:block">
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-56 rounded-2xl bg-white p-4 shadow-card"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-navy">Rowan &amp; Grain</p>
            <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
              <Star size={12} className="fill-amber-500" /> 4.9
            </span>
          </div>
          <p className="mt-1 text-[11px] text-ink-muted">Bespoke Joinery · Leeds</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-line">
            <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-amber-400 to-blue-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
