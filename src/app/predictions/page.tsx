import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getFeaturedPredictions } from "@/services/football-data";
import { PredictionCard } from "@/components/predictions/PredictionCard";

export const metadata: Metadata = {
  title: "Predictions",
  description: "Explore clearly labeled demo football predictions and score probabilities.",
  alternates: { canonical: "/predictions" },
};

export default async function PredictionsPage({
  searchParams,
}: {
  searchParams: Promise<{ competition?: string }>;
}) {
  const { competition } = await searchParams;
  const result = await getFeaturedPredictions();
  const predictions = result.predictions;
  const filtered = competition
    ? predictions.filter((item) => item.competition.toLowerCase() === competition.toLowerCase())
    : predictions;

  return (
    <main className="pt-[68px]">
      <section className="border-b border-white/8 py-16 lg:py-24">
        <div className="container-shell">
          <Link href="/" className="mb-8 flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--green)]"><ArrowLeft size={14}/>Back to overview</Link>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">Forecast board</p>
          <h1 className="display text-[clamp(3rem,9vw,7rem)] leading-[0.86]">Predictions</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)]">
            All fixtures on this page are fictional interface demonstrations. They are not real forecasts or live predictions.
          </p>
          {competition && (
            <p className="mt-5 border-l-2 border-[var(--gold)] pl-3 text-xs">
              Filter: {competition} · {filtered.length} demo result{filtered.length === 1 ? "" : "s"}
            </p>
          )}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.length ? filtered.map((prediction) => (
              <PredictionCard key={prediction.id} prediction={prediction} />
            )) : (
              <div className="col-span-full border border-white/10 p-8 text-sm text-[var(--muted)]">
                {competition
                  ? `No fixtures are listed for ${competition}.`
                  : result.message ?? "No prediction data is currently available."}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
