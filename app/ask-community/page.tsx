import type { Metadata } from "next";
import { MessageCircleQuestion, ThumbsUp, Users, Hammer } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Stagger, StaggerItem } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Ask Community",
  description: "Ask real tradespeople and homeowners questions about renovations, costs, and hiring — before you post a project.",
};

const threads = [
  {
    question: "Is it normal to pay a deposit before work starts?",
    tag: "Payments",
    replies: 24,
    votes: 58,
    excerpt: "Getting quotes for a bathroom refit and one trader is asking for 50% upfront. Is that standard practice?",
  },
  {
    question: "How long should a full rewire realistically take?",
    tag: "Electrical",
    replies: 17,
    votes: 41,
    excerpt: "Three-bed semi, no extension planned. Trying to work out if a two-week estimate is reasonable.",
  },
  {
    question: "Granite vs quartz for a busy family kitchen?",
    tag: "Kitchens",
    replies: 33,
    votes: 76,
    excerpt: "Weighing up durability, maintenance, and cost between the two for a worktop that'll see daily abuse.",
  },
  {
    question: "What questions should I ask before hiring a roofer?",
    tag: "Roofing",
    replies: 12,
    votes: 29,
    excerpt: "First time dealing with a full re-roof and want to avoid the classic rookie mistakes.",
  },
];

const guidelines = [
  { icon: Users, title: "Real trade experience", body: "Answers come from verified tradespeople and homeowners who've actually done the job." },
  { icon: ThumbsUp, title: "Upvoted, not paid", body: "The best answers rise through community votes, never through paid placement." },
  { icon: Hammer, title: "Built for decisions", body: "Every thread is aimed at helping you make one concrete hiring or budgeting decision." },
];

export default function AskCommunityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Ask Before You Hire"
        subtitle="Get honest answers from verified tradespeople and homeowners who've been through the same project."
      />

      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-16 top-0 -z-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {guidelines.map((g) => (
              <StaggerItem key={g.title}>
                <div className="h-full rounded-2xl border border-surface-line bg-surface-soft p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-amber-400">
                    <g.icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-bold text-navy">{g.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{g.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-navy">Recent questions</h2>
            <button className="flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105">
              <MessageCircleQuestion size={16} /> Ask a question
            </button>
          </div>

          <Stagger className="mt-8 flex flex-col gap-4">
            {threads.map((t) => (
              <StaggerItem key={t.question}>
                <div className="group flex items-start gap-5 rounded-2xl border border-surface-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-glow">
                  <div className="flex shrink-0 flex-col items-center gap-1 rounded-xl bg-surface-soft px-3 py-2 text-navy">
                    <ThumbsUp size={14} className="text-amber-500" />
                    <span className="text-sm font-bold">{t.votes}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-blue-500">{t.tag}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-navy transition-colors group-hover:text-amber-500">
                      {t.question}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted">{t.excerpt}</p>
                    <p className="mt-3 text-xs font-semibold text-ink-faint">{t.replies} replies</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
