import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prediction Methodology",
  description: "How FOOT.ORACLE defines transparent football probability analysis and its limitations.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <main className="pt-[68px]">
      <article className="container-shell max-w-[820px] py-16 lg:py-24">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">Model / 01</p>
        <h1 className="display text-5xl lg:text-7xl">Prediction methodology</h1>
        <div className="mt-10 space-y-7 text-sm leading-7 text-[var(--muted)]">
          <p>
            FOOT.ORACLE uses football statistics to communicate relative probabilities. A probability is an estimate,
            not a promise or a guaranteed outcome.
          </p>
          <h2 className="text-base font-bold text-white">Planned inputs</h2>
          <p>
            A live model should combine sufficient-sample recent form, home and away performance, goals scored and
            conceded, head-to-head history, league baselines and reliable expected-goals data where available.
          </p>
          <h2 className="text-base font-bold text-white">Markets</h2>
          <p>
            The engine is designed to support 1X2, double chance, over/under goals, both teams to score, correct score
            and draw-no-bet markets. Publishing requires valid inputs and a recorded methodology version.
          </p>
          <h2 className="text-base font-bold text-white">Limitations</h2>
          <p>
            Small samples, injuries, suspensions, tactical changes, fixture congestion and provider inconsistencies can
            reduce reliability. Historical backtesting must exclude data that would not have been available at prediction time.
          </p>
          <h2 className="text-base font-bold text-white">Current status</h2>
          <p>
            The cards currently visible in the public interface are explicitly labeled demonstration data. They are not
            forecasts from a calibrated production model and must not be used as betting advice.
          </p>
          <Link href="/history" className="inline-flex text-xs font-black uppercase tracking-[0.12em] text-[var(--green)]">
            View verified history
          </Link>
        </div>
      </article>
    </main>
  );
}
