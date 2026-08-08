import { stats } from "@/lib/data";
import AnimatedCounter from "./ui/AnimatedCounter";
import { Stagger, StaggerItem } from "./ui/ScrollReveal";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy py-16">
      <div className="pointer-events-none absolute -left-10 top-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-blob [animation-delay:3s]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StaggerItem key={stat.label}>
              <div className={`transition-transform duration-300 hover:scale-110 ${i !== 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""}`}>
                <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.value % 1 !== 0 ? 1 : 0} className="text-amber-400" />
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/60">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
