"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [paused, next]);

  const active = testimonials[index];

  return (
    <section id="reviews" className="relative overflow-hidden bg-navy py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-20 top-0 -z-0 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-0 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl animate-blob [animation-delay:3s]" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What People Say"
          title="The Proof Is In The Pudding"
          subtitle="Tradespeople are winning, homeowners are relieved. Here's what real Forgemark users have to say."
          align="center"
          className="mx-auto"
          dark
        />

        <div className="relative mt-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative min-h-[260px] overflow-hidden rounded-3xl bg-white p-8 shadow-card transition-transform duration-300 hover:scale-[1.01] sm:p-12">
            <Quote className="text-amber-400/50" size={40} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-4 font-display text-xl leading-relaxed text-navy sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-amber-400">
                    {active.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy">{active.name}</p>
                    <p className="text-xs text-ink-muted">{active.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button aria-label="Previous testimonial" onClick={prev} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-amber-400 hover:text-amber-400">
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button key={t.name} aria-label={`Show testimonial from ${t.name}`} onClick={() => setIndex(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-amber-400" : "w-1.5 bg-white/25"}`} />
              ))}
            </div>
            <button aria-label="Next testimonial" onClick={next} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-amber-400 hover:text-amber-400">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
