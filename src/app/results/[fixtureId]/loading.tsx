export default function FixtureLoading() {
  return (
    <main className="min-h-[65vh] pt-[68px]">
      <section className="container-shell py-12" aria-label="Loading fixture details">
        <div className="h-4 w-24 animate-pulse bg-white/[0.06]" />
        <div className="mt-8 h-64 animate-pulse border border-white/10 bg-[var(--surface)]" />
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="h-72 animate-pulse border border-white/10 bg-[var(--surface)]" />
          <div className="h-72 animate-pulse border border-white/10 bg-[var(--surface)]" />
        </div>
      </section>
    </main>
  );
}
