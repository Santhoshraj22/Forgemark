import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides on budgeting, hiring, and getting the most out of your next home renovation project.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHeader
        eyebrow="From The Journal"
        title="The Forgemark Blog"
        subtitle="Practical advice on budgeting, hiring, and getting the most from your renovation, written by our team and trade partners."
      />

      <section className="relative overflow-hidden bg-white py-24 sm:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 -z-0 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl animate-blob" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="card-tilt group flex h-full flex-col overflow-hidden rounded-2xl border border-surface-line bg-surface-soft shadow-card"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-125"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-50`} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{post.category}</span>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-navy transition-colors group-hover:text-amber-500">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-ink-muted">{post.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between pt-4 text-xs text-ink-faint">
                      <span className="flex items-center gap-1.5"><Clock size={12} /> {post.readTime}</span>
                      <ArrowUpRight size={15} className="text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
