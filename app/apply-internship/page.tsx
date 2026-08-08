import type { Metadata } from "next";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Apply for an Internship",
  description: "Join the Forgemark internship programme across engineering, design, and operations.",
};

const roles = [
  { title: "Frontend Engineering Intern", team: "Engineering", location: "Cambridge / Remote", type: "6 months" },
  { title: "Product Design Intern", team: "Design", location: "Cambridge", type: "6 months" },
  { title: "Trade Partnerships Intern", team: "Operations", location: "Remote", type: "3 months" },
  { title: "Data & Trust Intern", team: "Engineering", location: "Cambridge / Remote", type: "6 months" },
];

const perks = ["Paid, full-time internship", "Mentorship from senior team leads", "Real ownership from week one", "Flexible / hybrid working"];

export default function ApplyInternshipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Apply for an Internship"
        subtitle="We take on a small cohort of interns twice a year across engineering, design, and operations. Real projects, real ownership, from day one."
      />

      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-20 top-10 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap gap-3">
            {perks.map((perk) => (
              <span key={perk} className="rounded-full border border-surface-line bg-surface-soft px-4 py-2 text-xs font-semibold text-navy">
                {perk}
              </span>
            ))}
          </div>

          <SectionHeading eyebrow="Open Roles" title="Current internship openings" className="mt-14" />

          <Stagger className="mt-8 flex flex-col gap-4">
            {roles.map((role) => (
              <StaggerItem key={role.title}>
                <div className="group flex flex-col justify-between gap-4 rounded-2xl border border-surface-line bg-surface-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-glow sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{role.team}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-navy transition-colors group-hover:text-amber-500">
                      {role.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-4 text-xs text-ink-muted">
                      <span className="flex items-center gap-1.5"><MapPin size={12} /> {role.location}</span>
                      <span className="flex items-center gap-1.5"><Clock size={12} /> {role.type}</span>
                    </div>
                  </div>
                  <button className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105">
                    Apply now <ArrowRight size={14} />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl bg-navy p-10 text-center shadow-card sm:p-14">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-navy">
              <Briefcase size={22} />
            </span>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">Don&apos;t see the right role?</h2>
            <p className="max-w-md text-sm text-white/60">
              We review general applications every quarter. Send your CV and a short note on what you&apos;d want to work on.
            </p>
            <a href="mailto:internships@forgemark.co" className="mt-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-navy transition-transform hover:scale-105">
              Send a general application
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
