import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedPredictions } from "@/services/football-data";
import { PredictionCard } from "@/components/predictions/PredictionCard";

export async function FeaturedPredictions() {
  const result = await getFeaturedPredictions();
  const predictions = result.predictions;
  return (
    <section id="predictions" className="border-b border-white/8 bg-[linear-gradient(180deg,rgba(16,25,21,.4),transparent)] py-20 lg:py-28">
      <div className="container-shell">
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">02 / Forecast board</p>
            <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">The oracle&apos;s picks</h2>
          </div>
          <span className="hidden border border-white/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--green)] md:block">Fictional demo data</span>
        </div>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          The cards below are explicitly fictional interface demonstrations. They are not real forecasts, published predictions or live match data.
        </p>
        {predictions.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {predictions.map((prediction) => (
              <PredictionCard key={prediction.id} prediction={prediction} />
            ))}
          </div>
        ) : (
          <div role="status" className="mt-10 border border-white/10 bg-[var(--surface)] p-6 text-sm leading-6 text-[var(--muted)]">
            {result.message ?? "No prediction data is currently available."}
          </div>
        )}
        <Link href="/predictions" className="mt-8 flex h-12 items-center justify-center gap-3 border border-white/12 text-[11px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--green)]/50 hover:text-[var(--green)] sm:w-[220px]">
          View all predictions <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
