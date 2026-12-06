"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  ["What is FOOT.ORACLE?", "FOOT.ORACLE is an independent football analytics destination focused on match context, probability-based score forecasts and transparent prediction records."],
  ["How are exact-score predictions calculated?", "A statistical framework can combine form, scoring trends, venue performance and head-to-head context. Any published forecast should clearly identify the data and model basis."],
  ["What does a probability percentage mean?", "It represents an estimated likelihood, not a certain outcome. Percentages describe relative scenarios within a model and can change as match information changes."],
  ["How often are predictions published?", "Publishing frequency depends on available reliable data and editorial capacity. The site does not promise a fixed or live publication schedule."],
  ["Can a prediction be guaranteed?", "No. Football outcomes are uncertain. Probabilities are estimates and never guarantees of wins, results or financial returns."],
  ["Where can I see previous predictions?", "Previous predictions can be reviewed in the history archive once they are verified and published. The current archive contains no fabricated records."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b border-white/8 py-20 lg:py-28">
      <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">08 / Questions</p>
          <h2 className="display text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.9]">Read the small print.</h2>
        </div>
        <div className="border-t border-white/10">
          {faqs.map(([question, answer], index) => {
            const expanded = open === index;
            return (
              <div key={question} className="border-b border-white/10">
                <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : index)} className="flex min-h-[72px] w-full items-center justify-between gap-4 text-left">
                  <span className="text-sm font-bold sm:text-base">{question}</span>
                  <Plus size={18} className={`shrink-0 text-[var(--green)] transition ${expanded ? "rotate-45" : ""}`} />
                </button>
                {expanded && <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-[var(--muted)]">{answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
