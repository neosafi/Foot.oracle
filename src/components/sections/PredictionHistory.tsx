import Link from "next/link";
import { ArrowRight, Database } from "lucide-react";
import { verifiedHistoryPreview } from "@/data/demo-predictions";

export function PredictionHistory() {
  return (
    <section className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">06 / Transparency</p>
          <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">Every prediction counts.</h2>
          <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
            Verified match records, publication timestamps and model versions will be shown here as the archive becomes available.
          </p>
          <Link href="/history" className="mt-7 flex h-12 w-full items-center justify-center gap-3 border border-white/12 text-[11px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--green)]/50 sm:w-[210px]">
            View prediction history <ArrowRight size={15} />
          </Link>
        </div>
        <div className="border border-white/10 bg-[var(--surface)]">
          <div className="flex h-12 items-center justify-between border-b border-white/8 px-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Prediction archive</span>
            <span className="text-[9px] uppercase text-[var(--green)]">0 published</span>
          </div>
          {verifiedHistoryPreview.length === 0 ? (
            <div className="grid min-h-[260px] place-items-center text-center">
              <div>
                <Database size={28} strokeWidth={1.25} className="mx-auto text-[var(--muted)]" />
                <h3 className="mt-4 text-sm font-bold">No verified results yet</h3>
                <p className="mt-2 max-w-xs px-5 text-xs leading-5 text-[var(--muted)]">
                  We will publish verified outcomes only. No sample, fabricated or simulated history is shown.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
