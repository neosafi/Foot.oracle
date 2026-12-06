const steps = [
  ["Collect", "Gather relevant match and team statistics."],
  ["Analyze", "Evaluate form, scoring trends and performance."],
  ["Forecast", "Calculate possible outcomes and score probabilities."],
  ["Review", "Compare predictions with actual match results."],
];

export function HowItWorks() {
  return (
    <section className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">05 / Process</p>
        <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">From data to insight.</h2>
        <ol className="mt-12 grid gap-px bg-white/8 border border-white/8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, copy], index) => (
            <li key={title} className="relative min-h-[220px] bg-[var(--ink)] p-6">
              <span className="text-[11px] font-black tabular-nums text-[var(--green)]">0{index + 1}</span>
              <span className="absolute right-6 top-6 h-px w-10 bg-white/15" />
              <h3 className="mt-16 text-xl font-black uppercase">{title}</h3>
              <p className="mt-3 max-w-[220px] text-sm leading-6 text-[var(--muted)]">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
