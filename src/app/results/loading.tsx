export default function ResultsLoading() {
  return (
    <main className="min-h-[65vh] pt-[68px]">
      <section className="container-shell py-14" aria-label="Loading football results">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--green)]">
          Live match centre
        </p>
        <div className="mt-5 h-16 w-64 animate-pulse bg-white/[0.06]" />
        <div className="mt-10 h-12 animate-pulse border-b border-white/10 bg-white/[0.025]" />
        <div className="mt-8 space-y-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-24 animate-pulse border border-white/8 bg-[var(--surface)]" />
          ))}
        </div>
      </section>
    </main>
  );
}
