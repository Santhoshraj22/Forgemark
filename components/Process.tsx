"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-0 -z-0 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl animate-blob [animation-delay:1s]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 -z-0 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Simple Process"
          title="How To Find Verified Traders"
          subtitle="Find trusted professionals in 4 simple steps."
          align="center"
          className="mx-auto"
        />

        <Stagger className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-surface-line lg:block" />
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-6 hidden h-px bg-gradient-to-r from-amber-400 to-blue-500 lg:block"
          />
          {processSteps.map((step) => (
            <StaggerItem key={step.index}>
              <div className="text-center">
                <span className="mx-auto flex h-12 w-12 animate-bounceIn items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-amber-400 transition-transform duration-300 hover:scale-125 hover:rotate-12">
                  {step.index}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-14 flex justify-center">
          <Link href="/post-a-project" className="animate-pulseGlow rounded-full bg-blue-500 px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-110">
            Post Your Project Now
          </Link>
        </div>
      </div>
    </section>
  );
}
