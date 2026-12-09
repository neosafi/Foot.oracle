import type { Prediction } from "@/types/prediction";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function PredictionCard({ prediction }: { prediction: Prediction }) {
  const date = new Date(prediction.kickoffAt);
  return (
    <Link
      href={`/matches/${prediction.fixtureId}`}
      aria-label={`View match analysis for ${prediction.homeTeam} versus ${prediction.awayTeam}`}
      className="group block border border-white/10 bg-[var(--panel)] transition hover:-translate-y-1 hover:border-[var(--green)]/35"
    >
    <article>
      <header className="flex h-12 items-center justify-between border-b border-white/8 px-4">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-[var(--gold)]" />
          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{prediction.competition}</span>
        </div>
        <span className="border border-[var(--green)]/30 px-2 py-1 text-[8px] font-black uppercase tracking-[0.14em] text-[var(--green)]">DEMO</span>
      </header>
      <div className="px-4 pt-5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center">
          <div>
            <div className="grid h-12 w-12 place-items-center rounded-full border border-white/12 text-xs font-black" style={{ borderTopColor: "#D6AE52" }}>{prediction.homeCode}</div>
            <p className="mt-3 text-sm font-bold">{prediction.homeTeam}</p>
          </div>
          <div className="text-center">
            <span className="block text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">Predicted</span>
            <div className="mt-2 flex items-center gap-2 text-4xl font-black tabular-nums">
              <span className="text-[var(--green)]">{prediction.predictedHomeGoals}</span>
              <span className="text-lg text-[var(--muted)]">—</span>
              <span>{prediction.predictedAwayGoals}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="ml-auto grid h-12 w-12 place-items-center rounded-full border border-white/12 text-xs font-black" style={{ borderTopColor: "#00F58A" }}>{prediction.awayCode}</div>
            <p className="mt-3 text-sm font-bold">{prediction.awayTeam}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 border-y border-white/8 py-3">
          {[
            ["Home", prediction.homeWinProbability],
            ["Draw", prediction.drawProbability],
            ["Away", prediction.awayWinProbability],
          ].map(([label, value]) => (
            <div key={String(label)} className="text-center">
              <span className="block text-[8px] uppercase tracking-[0.12em] text-[var(--muted)]">{label}</span>
              <strong className="mt-1 block text-sm tabular-nums">{value}%</strong>
            </div>
          ))}
        </div>
        <p className="mt-4 min-h-[84px] text-xs leading-5 text-[#aab5af]">{prediction.explanation}</p>
      </div>
      <footer className="flex h-12 items-center justify-between border-t border-white/8 px-4">
        <span className="text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
          {date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })} · {date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
        </span>
        <ArrowUpRight size={15} className="text-[var(--muted)] transition group-hover:text-[var(--green)]" />
      </footer>
    </article>
    </Link>
  );
}
