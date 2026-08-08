"use client";

import Link from "next/link";
import Image from "next/image";
import { Wrench, Building2, ScanLine, LayoutGrid, Flame, Route, ChefHat, Mountain, ArrowUpRight, type LucideIcon } from "lucide-react";
import { categories } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const icons: Record<string, LucideIcon> = { Wrench, Building2, ScanLine, LayoutGrid, Flame, Route, ChefHat, Mountain };

export default function Categories() {
  return (
    <section id="categories" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-0 -z-0 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl animate-blob [animation-delay:1s]" />
      <div className="pointer-events-none absolute -right-16 bottom-10 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get Any Home Repair Done"
          title="Looking For A Service?"
          subtitle="From a dripping tap to a full loft conversion, find the right verified tradesperson for any job."
          align="center"
          className="mx-auto"
        />

        <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((category, i) => {
            const Icon = icons[category.icon] ?? Wrench;
            return (
              <StaggerItem key={category.name}>
                <a
                  href="#"
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-glow"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
                    priority={i < 4}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-navy/0 transition-opacity duration-500 group-hover:from-navy/95 group-hover:via-navy/60" />

                  <div className="relative z-10 m-4 mb-0 flex h-11 w-11 items-center justify-center self-start rounded-xl bg-white/15 text-amber-300 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-amber-400 group-hover:text-navy">
                    <Icon size={19} strokeWidth={2} />
                  </div>

                  <div className="relative z-10 p-4">
                    <h3 className="font-display text-sm font-semibold leading-tight text-white">{category.name}</h3>
                    <p className="mt-1 text-[11px] text-white/60">{category.blurb}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">{category.jobs}</span>
                      <span className="flex h-6 w-6 -translate-x-2 items-center justify-center rounded-full bg-white/10 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-10 flex justify-center">
          <Link href="/projects" className="group relative overflow-hidden rounded-full bg-navy px-7 py-3 text-sm font-bold text-white transition-transform hover:scale-105">
            <span className="relative z-10">View All Services</span>
            <span className="absolute top-0 left-0 h-full w-1/3 -skew-x-12 bg-white/20 opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
          </Link>
        </div>
      </div>
    </section>
  );
}
