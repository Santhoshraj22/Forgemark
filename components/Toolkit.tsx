"use client";

import Image from "next/image";
import { LayoutDashboard, MapPinned, Sparkles } from "lucide-react";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const cards = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    body: "Keep track of every job in one clean dashboard, from your first quote request to the final sign-off.",
    image: "https://picsum.photos/seed/toolkit-dashboard/500/300",
  },
  {
    icon: MapPinned,
    title: "Search With Postcode",
    body: "Find tradespeople near you — enter your postcode and browse verified, rated professionals in your area.",
    image: "https://picsum.photos/seed/toolkit-map/500/300",
  },
  {
    icon: Sparkles,
    title: "Write With AI",
    body: "Not sure how to describe your project? Our AI helps you write a clear, detailed brief in seconds.",
    image: "https://picsum.photos/seed/toolkit-ai/500/300",
  },
];

export default function Toolkit() {
  return (
    <section className="relative overflow-hidden bg-surface-soft py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-20 -top-10 -z-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -left-16 bottom-0 -z-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-blob [animation-delay:2.5s]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Your Forgemark Toolkit"
          title="Unlock Powerful Tools After Sign Up"
          subtitle="Everything you need to hire the right tradesperson, in one place."
          align="center"
          className="mx-auto"
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {cards.map((c) => (
            <StaggerItem key={c.title}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-surface-line bg-white text-center shadow-card transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-glow">
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={c.image}
                    alt={`${c.title} preview`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy/30 transition-colors duration-300 group-hover:bg-navy/10" />
                </div>
                <div className="relative p-8">
                  <span className="pointer-events-none absolute -right-8 -top-16 h-24 w-24 rounded-full bg-amber-400/0 blur-2xl transition-all duration-500 group-hover:bg-amber-400/25" />
                  <div className="mx-auto -mt-14 flex h-12 w-12 items-center justify-center rounded-2xl border-4 border-white bg-navy text-amber-400 shadow-card transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
                    <c.icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
