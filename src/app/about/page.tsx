import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the FOOT.ORACLE football analysis approach.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="pt-[68px]">
      <section className="border-b border-white/8 py-16 lg:py-24">
        <div className="container-shell">
          <Link href="/" className="mb-8 flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--green)]"><ArrowLeft size={14}/>Back to overview</Link>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">Our position</p>
          <h1 className="display max-w-[900px] text-[clamp(3rem,9vw,7rem)] leading-[0.86]">Football first.<br/>Numbers in context.</h1>
          <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
            <p className="text-lg leading-8">FOOT.ORACLE brings football statistics, match context and probability-based insight together in an accessible analytical format.</p>
            <p className="text-sm leading-7 text-[var(--muted)]">The product is editorial and analytical by design. It does not claim guaranteed outcomes, guaranteed profits or financial advice. Published information should always distinguish estimates from verified results.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
