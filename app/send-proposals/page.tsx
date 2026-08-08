import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, LineChart, MapPin, Wallet } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Send Proposals",
  description: "Join Forgemark as a tradesperson and start sending proposals on matched, local projects today.",
};

const perks = [
  { icon: MapPin, title: "Local, matched leads", body: "Only see projects that fit your trade, skill level, and service area — no wasted quotes." },
  { icon: BadgeCheck, title: "Verified profile badge", body: "Pass our checks once and stand out with a verified badge on every proposal you send." },
  { icon: Wallet, title: "Milestone-secured pay", body: "Funds are held before work starts and released the moment each milestone is signed off." },
  { icon: LineChart, title: "Track your win rate", body: "See which proposals convert and refine your pricing with real data from your dashboard." },
];

const tiers = [
  { name: "Starter", price: "Free", blurb: "Send up to 5 proposals a month, ideal for testing the platform.", features: ["5 proposals / month", "Standard profile", "Community support"] },
  { name: "Pro", price: "£29/mo", blurb: "For active trades sending proposals every week.", features: ["Unlimited proposals", "Verified badge", "Priority placement", "Dashboard analytics"], highlighted: true },
  { name: "Business", price: "£89/mo", blurb: "For teams managing multiple crews and larger jobs.", features: ["Everything in Pro", "Team seats", "Dedicated support", "Custom invoicing"] },
];

export default function SendProposalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Tradespeople"
        title="Send Proposals, Win More Work"
        subtitle="Join Forgemark as a verified tradesperson and start bidding on matched, local projects — no cold leads, no wasted quotes."
      >
        <Link href="/post-a-project" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-navy transition-transform hover:scale-105">
          Create your trade profile <ArrowRight size={16} />
        </Link>
      </PageHeader>

      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 top-10 -z-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-blob" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Why Traders Choose Us" title="Built for winning real work" align="center" className="mx-auto" />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <StaggerItem key={p.title}>
                <div className="group h-full rounded-2xl border border-surface-line bg-surface-soft p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-amber-400 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <p.icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-soft py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-16 bottom-0 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob [animation-delay:2s]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Plans" title="Simple pricing for every crew size" align="center" className="mx-auto" />
          <Stagger className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <StaggerItem key={tier.name}>
                <div className={`h-full rounded-3xl border p-8 shadow-card transition-all duration-300 hover:-translate-y-2 ${tier.highlighted ? "border-amber-400 bg-navy text-white hover:shadow-glow" : "border-surface-line bg-white hover:shadow-glow"}`}>
                  <h3 className={`font-display text-lg font-bold ${tier.highlighted ? "text-white" : "text-navy"}`}>{tier.name}</h3>
                  <p className={`mt-1 font-display text-3xl font-bold ${tier.highlighted ? "text-amber-400" : "text-navy"}`}>{tier.price}</p>
                  <p className={`mt-3 text-sm ${tier.highlighted ? "text-white/70" : "text-ink-muted"}`}>{tier.blurb}</p>
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className={`flex items-center gap-2 text-sm ${tier.highlighted ? "text-white/80" : "text-ink-muted"}`}>
                        <BadgeCheck size={15} className="text-amber-400" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/post-a-project"
                    className={`mt-8 block rounded-full px-5 py-3 text-center text-sm font-bold transition-transform hover:scale-105 ${tier.highlighted ? "bg-amber-400 text-navy" : "bg-navy text-white"}`}
                  >
                    Get started
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
