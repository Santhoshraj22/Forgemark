import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article not found" };
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className={`relative overflow-hidden bg-gradient-to-br ${post.gradient} pb-16 pt-40 sm:pt-48`}>
        <Image src={post.image} alt={post.title} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-navy/65" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <ScrollReveal>
            <Link href="/blogs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
              <ArrowLeft size={15} /> Back to blog
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <span className="mt-6 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{post.title}</h1>
            <div className="mt-5 flex items-center gap-5 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <ScrollReveal>
            <p className="text-lg leading-relaxed text-ink">{post.excerpt}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted">
            <p>
              Every project on Forgemark starts with a clear brief. The more detail
              you can share up front — measurements, materials, access constraints,
              and your ideal timeline — the sharper and more comparable the
              proposals you&apos;ll get back from verified tradespeople.
            </p>
            <p>
              We built this guide from patterns we see across thousands of live
              projects: what separates a brief that gets five strong quotes in a
              day from one that sits untouched for a week, and how to read a
              proposal once it lands in your dashboard.
            </p>
            <p>
              As with any home project, get more than one quote, ask for
              references on similar jobs, and keep communication inside your
              Forgemark dashboard so there&apos;s always a record if a dispute needs
              resolving.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-xl font-bold text-navy">More from the journal</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blogs/${r.slug}`}
                className="group rounded-2xl border border-surface-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-glow"
              >
                <span className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{r.category}</span>
                <h3 className="mt-2 font-display text-sm font-bold leading-snug text-navy transition-colors group-hover:text-amber-500">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
