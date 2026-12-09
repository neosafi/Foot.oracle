import Link from "next/link";

export default function MatchNotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 pt-[68px]">
      <div className="max-w-lg text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">404 / Match unavailable</p>
        <h1 className="display mt-4 text-5xl">Match not found</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">This fixture does not exist in the available demo or live data source.</p>
        <Link href="/predictions" className="mt-7 inline-flex h-12 items-center border border-white/15 px-5 text-xs font-black uppercase tracking-[0.12em]">
          View predictions
        </Link>
      </div>
    </main>
  );
}
