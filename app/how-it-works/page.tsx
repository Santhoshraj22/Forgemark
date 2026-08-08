import type { Metadata } from "next";
import Link from "next/link";
import { FileEdit, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";
import Process from "@/components/Process";
import Toolkit from "@/components/Toolkit";

export const metadata: Metadata = {
  title: "How It Works",
  description: "See exactly how Forgemark matches homeowners with verified tradespeople, from posting a project to milestone-secured payment.",
};

const faqs = [
  {
    icon: FileEdit,
    question: "What should I include in a project brief?",
    answer: "Scope of work, rough budget, location, and timeline. Photos help traders quote accurately on the first pass.",
  },
  {
    icon: Sparkles,
    question: "How fast will I get proposals?",
    answer: "Most homeowners see their first matched proposal within 24 hours of posting a complete brief.",
  },
  {
    icon: ShieldCheck,
    question: "How are tradespeople verified?",
    answer: "Every profile passes identity checks, insurance verification, and a review of past project history before they can bid.",
  },
  {
    icon: Handshake,
    question: "When does payment actually release?",
    answer: "Funds are held securely and released automatically once you sign off on each agreed milestone.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Simple Process"
        title="How Forgemark Works"
        subtitle="From your first brief to a finished job, here's exactly what happens at every stage of a Forgemark project."
      >
        <Link
          href="/post-a-project"
          className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-navy transition-transform hover:scale-105"
        >
          Post your project now
        </Link>
      </PageHeader>

      <Process />
      <Toolkit />

      <section className="relative overflow-hidden bg-white py-24 sm:py-28">
        <div className="pointer-events-none absolute -left-20 top-10 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Everything You're Wondering"
            subtitle="Still unsure about a step? These are the questions homeowners ask us most."
            align="center"
            className="mx-auto"
          />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <div className="group h-full rounded-2xl border border-surface-line bg-surface-soft p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-glow">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-amber-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <faq.icon size={18} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
