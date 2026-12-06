import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { competitions } from "@/data/competitions";

export function Competitions() {
  return (
    <section className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">04 / Coverage</p>
        <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">Football without borders.</h2>
        <div className="mt-10 grid border-l border-t border-white/8 sm:grid-cols-2 lg:grid-cols-3">
          {competitions.map((competition, index) => (
            <article key={competition.code} className="group relative min-h-[150px] border-b border-r border-white/8 p-5 transition hover:bg-[var(--surface)]">
              <div className="flex items-start justify-between">
                <span className="text-[10px] tabular-nums text-[var(--muted)]">0{index + 1}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)]/30 text-[10px] font-black text-[var(--gold)]">{competition.code}</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <h3 className="text-sm font-black">{competition.name}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{competition.region}</p>
                </div>
                <Link href={`/predictions?competition=${encodeURIComponent(competition.name)}`} aria-label={`Explore ${competition.name} predictions`} className="grid h-11 w-11 place-items-center border border-white/10 transition group-hover:border-[var(--green)]/40 group-hover:text-[var(--green)]">
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
