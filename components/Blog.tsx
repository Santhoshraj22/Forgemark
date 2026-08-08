"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

export default function Blog() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1, 5);

  return (
    <section id="blog" className="relative overflow-hidden bg-surface-soft py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-20 top-10 -z-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl animate-blob [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute -left-16 bottom-0 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="From The Journal"
            title="Latest From The Blog"
            subtitle="Practical advice on budgeting, hiring, and getting the most from your renovation."
          />
          <Link
            href="/blogs"
            className="group hidden shrink-0 items-center gap-1.5 rounded-full border border-surface-line bg-white px-5 py-2.5 text-sm font-bold text-navy transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-glow sm:inline-flex"
          >
            View all articles
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Link
            href={`/blogs/${featured.slug}`}
            className="card-tilt group relative col-span-1 overflow-hidden rounded-3xl shadow-card lg:col-span-2 lg:row-span-2"
          >
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-navy/0 transition-colors duration-500 group-hover:from-navy/95" />
            <div className="relative flex h-full min-h-[280px] flex-col justify-end p-7 sm:p-9">
              <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                {featured.category}
              </span>
              <h3 className="mt-4 max-w-md font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/70">{featured.excerpt}</p>
              <span className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-white/60">
                <Clock size={13} /> {featured.readTime} · {featured.date}
              </span>
            </div>
          </Link>

          <Stagger className="col-span-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            {rest.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-surface-line bg-white p-3 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-glow"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-500 group-hover:scale-125"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{post.category}</span>
                    <h4 className="mt-1 truncate font-display text-sm font-bold leading-snug text-navy transition-colors group-hover:text-amber-500">
                      {post.title}
                    </h4>
                    <span className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ink-muted">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Link
          href="/blogs"
          className="mt-8 flex w-full items-center justify-center gap-1.5 rounded-full border border-surface-line bg-white px-5 py-3 text-sm font-bold text-navy sm:hidden"
        >
          View all articles <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}
