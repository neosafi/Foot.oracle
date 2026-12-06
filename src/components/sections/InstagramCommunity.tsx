import { Camera } from "lucide-react";
import { siteConfig } from "@/config/site";

export function InstagramCommunity() {
  return (
    <section className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
        <div>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">07 / Community</p>
          <h2 className="display text-[clamp(2.5rem,7vw,5.2rem)] leading-[0.9]">Join the foot.oracle community.</h2>
        </div>
        <div className="border border-white/10 bg-[var(--surface)] p-5 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full border border-[var(--green)]/40 bg-[var(--green)]/5">
                <Camera size={24} />
              </div>
              <div>
                <h3 className="font-black">@foot.oracle</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">Football forecasts, match insight and daily content</p>
              </div>
            </div>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 bg-[var(--green)] px-5 text-[11px] font-black uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-white">
              <Camera size={15} /> Follow
            </a>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/8 pt-6" aria-label="Instagram content not embedded">
            {[1,2,3].map((item) => (
              <a key={item} href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label={`Open @foot.oracle on Instagram, preview ${item}`} className="relative aspect-square overflow-hidden border border-white/8 bg-[linear-gradient(135deg,#101915,#050807)]">
                <span className="absolute left-3 top-3 h-5 w-5 border border-[var(--green)]/30" />
                <span className="absolute bottom-3 right-3 text-[8px] font-bold text-[var(--muted)]">FO / 0{item}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
