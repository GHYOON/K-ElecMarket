"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SimOutput } from "@/lib/revenue";
import { formatKrw } from "@/lib/format";

type Labels = {
  monthly: string;
  energy: string;
  capacity: string;
  ancillary: string;
  penalty: string;
};

export function RevenueBreakdownChart({
  output,
  labels,
}: {
  output: SimOutput;
  labels: Labels;
}) {
  const data = [
    {
      name: labels.monthly,
      [labels.energy]: output.energy,
      [labels.capacity]: output.capacity,
      [labels.ancillary]: output.ancillary,
      [labels.penalty]: -output.imbalancePenalty,
    },
  ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            width={80}
            tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}M`}
          />
          <Tooltip
            contentStyle={{
              background: "#0b1430",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              color: "#e2e8f0",
              fontSize: 12,
            }}
            formatter={(v: number) => `${formatKrw(v)} KRW`}
            labelStyle={{ color: "#cbd5e1" }}
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
          />
          <Legend wrapperStyle={{ color: "#cbd5e1", fontSize: 12 }} />
          <Bar dataKey={labels.energy} stackId="a" fill="#22d3ee" />
          <Bar dataKey={labels.capacity} stackId="a" fill="#3b82f6" />
          <Bar dataKey={labels.ancillary} stackId="a" fill="#22c55e" />
          <Bar dataKey={labels.penalty} stackId="a" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
