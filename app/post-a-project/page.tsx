"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, FileEdit, Handshake, Users } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ScrollReveal, { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";
import { categories } from "@/lib/data";

const miniSteps = [
  { icon: FileEdit, label: "Describe the job" },
  { icon: Users, label: "Get matched" },
  { icon: Handshake, label: "Hire & track" },
];

export default function PostProjectPage() {
  const [budget, setBudget] = useState(15000);
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Start Today — It's Free"
        title="Post Your Project"
        subtitle="Tell us the essentials and we'll match you with verified tradespeople who actually fit the job."
      />

      <section className="relative overflow-hidden bg-surface-soft py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-16 top-10 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -right-16 bottom-0 -z-0 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl animate-blob [animation-delay:2s]" />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-navy shadow-card lg:grid-cols-5">
            <ScrollReveal className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Three steps to your first quote
              </h2>
              <p className="mt-4 text-white/60">
                Once your project goes live, verified local tradespeople review it and send tailored proposals — usually within a day.
              </p>

              <div className="mt-9 flex flex-col gap-5">
                {miniSteps.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-amber-400">
                      {i + 1}
                    </span>
                    <step.icon size={16} className="text-amber-400" />
                    <span className="text-sm text-white/80">{step.label}</span>
                  </div>
                ))}
              </div>

              <ul className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-amber-400" /> No cost to post a project</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-amber-400" /> Only pay when you hire</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-amber-400" /> Funds protected by milestones</li>
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="bg-white p-8 text-navy sm:p-12 lg:col-span-3">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Handshake size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">Request received</h3>
                  <p className="mt-2 max-w-sm text-sm text-ink-muted">
                    We&apos;re matching your project with verified local tradespeople now. Expect your first proposals within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  className="flex flex-col gap-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-sm">
                      <span className="font-semibold text-navy">Project category</span>
                      <select required defaultValue="" className="rounded-xl border border-surface-line bg-surface-soft px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                        <option value="" disabled>Select a category</option>
                        {categories.map((c) => (
                          <option key={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm">
                      <span className="font-semibold text-navy">Postcode</span>
                      <input required type="text" placeholder="e.g. LS1 4DY" className="rounded-xl border border-surface-line bg-surface-soft px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-amber-400/50" />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-semibold text-navy">Project summary</span>
                    <textarea required rows={3} placeholder="Briefly describe the work you need done..." className="resize-none rounded-xl border border-surface-line bg-surface-soft px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-amber-400/50" />
                  </label>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-navy">Estimated budget</span>
                      <span className="font-display font-bold text-amber-500">£{budget.toLocaleString("en-GB")}</span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={60000}
                      step={500}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-line accent-amber-400"
                      aria-label="Estimated budget"
                    />
                    <div className="flex justify-between text-xs text-ink-faint">
                      <span>£500</span>
                      <span>£60,000+</span>
                    </div>
                  </div>

                  <button type="submit" className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3.5 text-sm font-bold text-navy transition-transform hover:scale-[1.02] sm:w-fit">
                    Submit project <ArrowRight size={16} />
                    <span className="absolute top-0 left-0 h-full w-1/3 -skew-x-12 bg-white/40 opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
