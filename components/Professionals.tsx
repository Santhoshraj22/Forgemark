"use client";

import Image from "next/image";
import { BadgeCheck, Star, MapPin } from "lucide-react";
import { professionals } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

export default function Professionals() {
  return (
    <section id="professionals" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-20 top-1/3 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob [animation-delay:1.8s]" />
      <div className="pointer-events-none absolute -right-16 top-0 -z-0 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl animate-blob" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Trusted By Homeowners"
          title="Why Choose Forgemark"
          subtitle="Every trader on Forgemark is verified, rated, and ready to work — so you get competitive bids from qualified professionals, not random strangers."
          align="center"
          className="mx-auto"
        />

        <Stagger className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {professionals.map((pro) => (
            <StaggerItem key={pro.name}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-surface-line bg-surface-soft transition-all duration-300 hover:-translate-y-2 hover:scale-[1.04] hover:shadow-glow hover:shadow-card">
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={pro.image}
                    alt={pro.name}
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.15]"
                  />
                  <div
                    className={`absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-100 ${
                      pro.accent === "brass" ? "bg-gradient-to-br from-amber-300/60 to-amber-500/40" : "bg-gradient-to-br from-blue-500/40 to-navy/30"
                    }`}
                  />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-navy/80 font-display text-[10px] font-bold text-amber-400 backdrop-blur-sm">
                    {pro.initials}
                  </span>
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-1">
                    <p className="truncate text-sm font-bold text-navy">{pro.name}</p>
                    {pro.verified && <BadgeCheck size={14} className="shrink-0 text-blue-500" />}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-muted">
                    <MapPin size={11} /> {pro.location}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-amber-500">
                    <Star size={11} className="fill-amber-500" /> {pro.rating.toFixed(1)}
                    <span className="text-ink-faint">({pro.reviews})</span>
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
