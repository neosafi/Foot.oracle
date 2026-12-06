"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { outcome: "Home", probability: 48, fill: "#00F58A" },
  { outcome: "Draw", probability: 27, fill: "#D6AE52" },
  { outcome: "Away", probability: 25, fill: "#89958E" },
];

export function ProbabilityChart() {
  return (
    <div className="h-[260px] w-full" role="img" aria-label="Demo probability distribution: home 48 percent, draw 27 percent, away 25 percent">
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
