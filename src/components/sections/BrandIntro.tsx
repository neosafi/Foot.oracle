import { BarChart3, Goal, Radar } from "lucide-react";

const features = [
  { icon: BarChart3, title: "Data-driven insights", copy: "Analyze team form, scoring trends and historical performance." },
  { icon: Goal, title: "Exact score forecasts", copy: "Explore probability-based score predictions and competing outcomes." },
  { icon: Radar, title: "Match intelligence", copy: "Understand the numbers behind upcoming fixtures and match context." },
];

export function BrandIntro() {
  return (
    <section id="about" className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">01 / The method</p>
            <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">More than just a score.</h2>
          </div>
          <p className="max-w-xl self-end text-lg leading-8 text-[#aab5af] lg:justify-self-end">
            Football is passion. Statistics reveal another side of the game. FOOT.ORACLE brings both together.
          </p>
        </div>
        <div className="mt-14 grid border-l border-t border-white/8 md:grid-cols-3">
          {features.map((feature, index) => (
            <article key={feature.title} className="min-h-[220px] border-b border-r border-white/8 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <feature.icon size={22} strokeWidth={1.5} className="text-[var(--green)]" />
                <span className="text-[10px] tabular-nums text-[var(--muted)]">0{index + 1}</span>
              </div>
              <h3 className="mt-14 text-sm font-black uppercase tracking-[0.08em]">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{feature.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
