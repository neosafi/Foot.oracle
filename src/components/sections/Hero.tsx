import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="hero-glow relative min-h-[760px] overflow-hidden border-b border-white/8 pt-[68px] lg:min-h-[820px]">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/2 top-[-15%] h-[420px] w-[110%] -translate-x-1/2 rounded-[50%] border border-white/8 bg-[radial-gradient(circle,rgba(255,255,255,.06),transparent_70%)] blur-sm" />
      </div>
      <div className="container-shell relative grid gap-10 pb-14 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-20 lg:pt-16">
        <div className="relative z-10 reveal">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--green)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--green)]">Match intelligence / 001</span>
          </div>
          <h1 className="display max-w-[760px] text-[clamp(3.25rem,10vw,7.2rem)] leading-[0.82]">
            The game has <span className="text-[var(--green)]">numbers.</span><br />
            <span className="text-white/92">We read the story.</span>
          </h1>
          <p className="mt-7 max-w-[580px] text-[15px] leading-7 text-[#aab5af] md:text-base">
            Explore football predictions, exact-score forecasts and match analysis backed by statistics.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/predictions" className="flex h-14 items-center justify-center gap-3 bg-[var(--green)] px-6 text-[12px] font-black uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-white">
              Explore Predictions <ArrowRight size={16} />
            </Link>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="flex h-14 items-center justify-center gap-2 border border-white/12 px-6 text-[12px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--green)]/50">
              <Camera size={16} /> Follow on Instagram
            </a>
          </div>
        </div>

        <div className="reveal reveal-delay relative min-h-[390px] lg:min-h-[540px]">
          <div className="absolute right-0 top-2 w-[94%] border border-white/10 bg-[rgba(10,17,14,.88)] p-3 shadow-[0_30px_80px_rgba(0,0,0,.45)] sm:w-[88%] lg:top-10">
            <div className="flex h-9 items-center justify-between border-b border-white/8 px-2">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Fixture model / preview</span>
              <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--green)]"><i className="h-1.5 w-1.5 rounded-full bg-[var(--green)]" /> Demo</span>
            </div>
            <div className="pitch-grid relative aspect-[4/3] overflow-hidden">
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label="Stylized football pitch match analysis diagram">
                <rect x="16" y="20" width="368" height="260" rx="1" fill="none" stroke="rgba(245,247,245,.24)" strokeWidth="1.5"/>
                <line x1="200" y1="20" x2="200" y2="280" stroke="rgba(245,247,245,.18)" strokeWidth="1.5"/>
                <circle cx="200" cy="150" r="42" fill="none" stroke="rgba(245,247,245,.18)" strokeWidth="1.5"/>
                <rect x="16" y="92" width="72" height="116" fill="none" stroke="rgba(245,247,245,.18)" strokeWidth="1.5"/>
                <rect x="312" y="92" width="72" height="116" fill="none" stroke="rgba(245,247,245,.18)" strokeWidth="1.5"/>
                <path d="M83 116 C115 116 110 184 83 184" fill="none" stroke="rgba(0,245,138,.26)" strokeWidth="1.5"/>
                <path d="M317 116 C285 116 290 184 317 184" fill="none" stroke="rgba(214,174,82,.30)" strokeWidth="1.5"/>
                <g fill="#00F58A">
                  <circle cx="118" cy="118" r="4"/><circle cx="158" cy="166" r="4"/><circle cx="226" cy="132" r="4"/><circle cx="278" cy="188" r="4"/>
                </g>
                <g fill="#D6AE52">
                  <circle cx="144" cy="82" r="4"/><circle cx="202" cy="210" r="4"/><circle cx="302" cy="112" r="4"/>
                </g>
                <path d="M118 118 C158 166 226 132 278 188" fill="none" stroke="#00F58A" strokeWidth="1.5" strokeDasharray="5 5"/>
              </svg>
              <div className="absolute left-[8%] top-[16%] border-l-2 border-[var(--green)] bg-[var(--ink)]/90 px-3 py-2">
                <span className="block text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">Form edge</span>
                <strong className="text-xl tabular-nums">+0.38</strong>
              </div>
              <div className="absolute bottom-[10%] right-[7%] border-l-2 border-[var(--gold)] bg-[var(--ink)]/90 px-3 py-2">
                <span className="block text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">Score profile</span>
                <strong className="text-xl tabular-nums">2—1</strong>
              </div>
            </div>
            <div className="grid grid-cols-3 border-t border-white/8">
              {[
                ["HOME", "48%"], ["DRAW", "27%"], ["AWAY", "25%"],
              ].map(([label, value]) => (
                <div key={label} className="border-r border-white/8 px-2 py-3 last:border-r-0">
                  <span className="block text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">{label}</span>
                  <strong className="mt-1 block text-lg tabular-nums">{value}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 hidden border border-white/10 bg-[var(--surface)] px-4 py-3 sm:block">
            <span className="block text-[8px] uppercase tracking-[0.18em] text-[var(--muted)]">Brand status</span>
            <span className="mt-1 flex items-center gap-2 text-[10px] font-bold uppercase"><i className="h-1.5 w-1.5 rounded-full bg-[var(--green)]" /> Demo system</span>
          </div>
        </div>
      </div>
      <div className="ticker absolute bottom-0 inset-x-0 border-t border-white/8 bg-[var(--ink)]/80">
        <div className="ticker-track py-3">
          {[0,1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {["FOOTBALL / NUMBERS", "FORM / CONTEXT", "PROBABILITY / UNCERTAINTY", "MATCH / INTELLIGENCE"].map((item) => (
                <span key={item} className="mx-6 whitespace-nowrap text-[9px] font-bold tracking-[0.22em] text-[#738078]">
                  {item}<b className="ml-12 text-[var(--green)]">◆</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
