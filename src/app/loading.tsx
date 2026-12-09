export default function Loading() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 pt-[68px]" aria-live="polite">
      <div className="text-center">
        <span className="mx-auto block h-8 w-8 animate-spin border-2 border-white/10 border-t-[var(--green)]" />
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Loading match intelligence</p>
      </div>
    </main>
  );
}
