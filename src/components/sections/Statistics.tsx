import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProbabilityChart } from "@/components/predictions/ProbabilityChart";

export function Statistics() {
  return (
    <section id="statistics" className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">03 / Match analysis</p>
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">Behind every prediction.</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">
              The analysis framework examines form, scoring context, venue performance and head-to-head information where reliable data is available.
            </p>
            <Link href="/statistics" className="mt-7 flex h-12 w-full items-center justify-center gap-3 border border-white/12 text-[11px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--green)]/50 sm:w-[190px]">
              Open statistics <ArrowRight size={15} />
            </Link>
          </div>
          <div className="border border-white/10 bg-[var(--surface)]">
            <div className="flex h-12 items-center justify-between border-b border-white/8 px-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Score probability / demo</span>
              <span className="text-[9px] font-bold text-[var(--green)]">FICTIONAL UI</span>
            </div>
            <div className="p-4 sm:p-6">
              <ProbabilityChart />
            </div>
            <div className="grid grid-cols-2 border-t border-white/8 sm:grid-cols-4">
              {[
                ["Recent form", "—"],
                ["Goals scored", "—"],
                ["Goals conceded", "—"],
                ["Head-to-head", "—"],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-r border-white/8 p-4 sm:border-b-0">
                  <span className="block text-[8px] uppercase tracking-[0.12em] text-[var(--muted)]">{label}</span>
                  <strong className="mt-2 block text-sm text-[#68756f]">{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
