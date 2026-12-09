import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function FixtureNotFound() {
  return (
    <main className="min-h-[60vh] pt-[68px]">
      <section className="container-shell py-14">
        <Link
          href="/results"
          className="inline-flex items-center gap-2 text-xs font-bold text-[var(--muted)] transition hover:text-[var(--green)]"
        >
          <ArrowLeft size={14} /> All results
        </Link>
        <div className="mt-10 max-w-xl border border-white/10 bg-[var(--surface)] p-7 sm:p-9">
          <SearchX size={20} className="text-[var(--gold)]" />
          <p className="mt-5 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--gold)]">
            Fixture not found
          </p>
          <h1 className="display mt-3 text-3xl">No matching fixture</h1>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            This fixture ID is invalid or API-Football has no record for it.
          </p>
          <Link
            href="/results"
            className="mt-6 inline-flex h-10 items-center border border-[var(--green)]/35 px-4 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--green)] transition hover:bg-[var(--green)] hover:text-[var(--ink)]"
          >
            Back to results
          </Link>
        </div>
      </section>
    </main>
  );
}
