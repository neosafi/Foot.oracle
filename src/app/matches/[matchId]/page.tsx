import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getPredictionByFixtureId } from "@/services/football-data";
import { ProbabilityChart } from "@/components/predictions/ProbabilityChart";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ matchId: string }>;
}): Promise<Metadata> {
  const { matchId } = await params;
  const prediction = await getPredictionByFixtureId(matchId);
  if (!prediction) return { title: "Match not found" };
  return {
    title: `${prediction.homeTeam} vs ${prediction.awayTeam}`,
    description: `Match analysis for ${prediction.homeTeam} versus ${prediction.awayTeam} in ${prediction.competition}.`,
    alternates: { canonical: `/matches/${matchId}` },
  };
}

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;
  const prediction = await getPredictionByFixtureId(matchId);
  if (!prediction) notFound();
  const kickoff = new Date(prediction.kickoffAt);

  return (
    <main className="pt-[68px]">
      <section className="border-b border-white/8 py-12 lg:py-20">
        <div className="container-shell">
          <Link href="/predictions" className="mb-8 flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--green)]">
            <ArrowLeft size={14} /> Back to predictions
          </Link>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">{prediction.competition}</p>
          <h1 className="display mt-4 text-[clamp(2.5rem,8vw,6rem)] leading-[0.9]">
            {prediction.homeTeam} <span className="text-[var(--muted)]">vs</span> {prediction.awayTeam}
          </h1>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-[var(--muted)]">
            <span>{kickoff.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
            <span className="border border-[var(--green)]/30 px-2 py-1 font-bold text-[var(--green)]">DEMO ANALYSIS</span>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="border border-white/10 bg-[var(--panel)] p-5 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">1X2 probability</p>
              <ProbabilityChart probabilities={[
                { label: "Home", value: prediction.homeWinProbability },
                { label: "Draw", value: prediction.drawProbability },
                { label: "Away", value: prediction.awayWinProbability },
              ]} />
            </div>
            <aside className="border border-white/10 bg-[var(--surface)] p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">Demo methodology</p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{prediction.explanation}</p>
              <p className="mt-5 border-t border-white/8 pt-5 text-xs leading-6 text-[var(--muted)]">
                These values are fictional interface examples. They are not live forecasts or guarantees.
              </p>
              <Link href="/methodology" className="mt-5 inline-flex text-xs font-bold text-[var(--green)]">Read methodology</Link>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
