import Link from "next/link";
import { Camera } from "lucide-react";
import { Wordmark } from "@/components/layout/Header";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070b09]">
      <div className="container-shell py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_.8fr_.8fr]">
          <div>
            <Wordmark compact />
            <p className="mt-5 max-w-sm text-sm leading-6 text-[var(--muted)]">
              Independent football statistics, match analysis and probability-based insights.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid gap-3 text-sm">
            <Link className="hover:text-[var(--green)]" href="/results">Results</Link>
            <Link className="hover:text-[var(--green)]" href="/predictions">Predictions</Link>
            <Link className="hover:text-[var(--green)]" href="/statistics">Statistics</Link>
            <Link className="hover:text-[var(--green)]" href="/history">History</Link>
            <Link className="hover:text-[var(--green)]" href="/about">About</Link>
            <Link className="hover:text-[var(--green)]" href="/methodology">Methodology</Link>
            <Link className="hover:text-[var(--green)]" href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Legal and social" className="grid gap-3 text-sm">
            <a className="flex items-center gap-2 hover:text-[var(--green)]" href={siteConfig.instagram} target="_blank" rel="noreferrer"><Camera size={15}/>Instagram</a>
            <Link className="hover:text-[var(--green)]" href="/privacy">Privacy Policy</Link>
            <Link className="hover:text-[var(--green)]" href="/terms">Terms of Use</Link>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/8 pt-6">
          <p className="max-w-4xl text-xs leading-5 text-[var(--muted)]">
            Football predictions are statistical estimates, not guarantees. All match outcomes are uncertain.
            FOOT.ORACLE does not guarantee winning results or financial returns.
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-[#68756f]">© {new Date().getFullYear()} FOOT.ORACLE</p>
        </div>
      </div>
    </footer>
  );
}
