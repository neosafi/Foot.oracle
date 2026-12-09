"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type ProbabilityPoint = {
  label: "Home" | "Draw" | "Away";
  value: number;
};

export function ProbabilityChart({ probabilities }: { probabilities?: ProbabilityPoint[] }) {
  const data = (probabilities ?? [
    { label: "Home" as const, value: 48 },
    { label: "Draw" as const, value: 27 },
    { label: "Away" as const, value: 25 },
  ]).map((item) => ({ outcome: item.label, probability: item.value }));
  const ariaLabel = `Probability distribution: ${data.map((item) => `${item.outcome} ${item.probability} percent`).join(", ")}`;

  return (
    <div className="h-[260px] w-full" role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 4, bottom: 0, left: -24 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="outcome" axisLine={false} tickLine={false} />
          <YAxis domain={[0, 60]} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,.03)" }}
            contentStyle={{ background: "#050807", border: "1px solid rgba(255,255,255,.10)", borderRadius: 0, fontSize: 12 }}
            formatter={(value) => [`${value}%`, "Probability"]}
          />
          <Bar dataKey="probability" radius={[2, 2, 0, 0]} fill="#00F58A" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
