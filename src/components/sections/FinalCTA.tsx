import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-b border-white/8 py-20 lg:py-28">
      <div className="absolute inset-0 hero-glow" />
      <div className="container-shell relative text-center">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">The next match</p>
        <h2 className="display mx-auto max-w-[900px] text-[clamp(3rem,8vw,7rem)] leading-[0.86]">Ready to see the game differently?</h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[var(--muted)]">
          Explore the numbers. Understand the match. Follow the predictions.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/predictions" className="flex h-14 items-center justify-center gap-3 bg-[var(--green)] px-7 text-[12px] font-black uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-white">
            Explore Predictions <ArrowRight size={16} />
          </Link>
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="flex h-14 items-center justify-center gap-2 border border-white/12 px-7 text-[12px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--green)]/50">
            <Camera size={16} /> Follow FOOT.ORACLE
          </a>
        </div>
      </div>
    </section>
  );
}
