import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "FOOT.ORACLE terms of use and responsible content disclaimer.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="pt-[68px]">
      <article className="container-shell max-w-[820px] py-16 lg:py-24">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">Legal / 02</p>
        <h1 className="display text-5xl lg:text-7xl">Terms of use</h1>
        <div className="mt-10 space-y-6 text-sm leading-7 text-[var(--muted)]">
          <p>FOOT.ORACLE provides football statistics and informational analysis for editorial purposes.</p>
          <h2 className="text-base font-bold text-white">No guarantees</h2>
          <p>Football predictions are statistical estimates, not guarantees. Match outcomes are uncertain, and FOOT.ORACLE does not guarantee winning results or financial returns.</p>
          <h2 className="text-base font-bold text-white">Responsible use</h2>
          <p>Content must not be interpreted as investment or betting advice. Users remain responsible for decisions made from general football information.</p>
          <h2 className="text-base font-bold text-white">Demo information</h2>
          <p>Where the interface presents cards marked DEMO, the names, fixtures and probabilities are fictional UI examples and must not be treated as real predictions.</p>
          <h2 className="text-base font-bold text-white">Responsible gambling</h2>
          <p>Content is informational and does not encourage betting. Anyone choosing to wager should set limits, never chase losses and seek local support resources if gambling stops being safe or enjoyable.</p>
        </div>
      </article>
    </main>
  );
}
