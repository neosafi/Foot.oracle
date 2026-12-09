import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Prediction History",
  description: "Verified football prediction history and transparent result records.",
  alternates: { canonical: "/history" },
};

export default function HistoryPage() {
  return (
    <main className="pt-[68px]">
      <section className="border-b border-white/8 py-16 lg:py-24">
        <div className="container-shell">
          <Link href="/" className="mb-8 flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--green)]"><ArrowLeft size={14}/>Back to overview</Link>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">Transparency archive</p>
          <h1 className="display text-[clamp(3rem,9vw,7rem)] leading-[0.86]">Prediction history</h1>
          <div className="mt-10 border border-white/10 bg-[var(--surface)] p-8 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--green)]">0 verified records</span>
            <h2 className="mt-4 text-xl font-black">No fabricated history</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">
              This archive intentionally contains no sample or simulated results. Verified predictions, final scores and model versions will appear only after they can be substantiated.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
