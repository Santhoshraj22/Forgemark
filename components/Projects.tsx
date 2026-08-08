"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { projects } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-surface-soft py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-20 top-10 -z-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-blob [animation-delay:2s]" />
      <div className="pointer-events-none absolute -left-16 bottom-0 -z-0 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Real Work, Real Results"
            title="Explore Real Projects"
            subtitle="From loft conversions in Leeds to boiler installs in Bristol."
          />
          <Link href="/projects" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105">
            Explore Projects
          </Link>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group overflow-hidden rounded-2xl border border-surface-line bg-white shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 24vw, 45vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-125"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-60`} />
                  <div className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/10" />
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-navy">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> {p.status}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{p.category}</p>
                  <h3 className="mt-1 truncate font-display text-sm font-bold text-navy">{p.title}</h3>
                  <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {p.location}</span>
                    <span className="font-semibold text-emerald-600">{p.budget}</span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
