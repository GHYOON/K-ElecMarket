"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { sampleHourlySmp } from "@/data/sample-smp";

export function SMPChart() {
  const data = sampleHourlySmp.map((d) => ({
    hour: `${String(d.hour).padStart(2, "0")}시`,
    smp: d.smp,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="smpFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis
            dataKey="hour"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            interval={1}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            width={44}
            domain={[0, "dataMax + 20"]}
          />
          <Tooltip
            contentStyle={{
              background: "#0b1430",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              color: "#e2e8f0",
              fontSize: 12,
            }}
            formatter={(v: number) => [`${v} KRW/kWh`, "SMP"]}
            labelStyle={{ color: "#cbd5e1" }}
          />
          <Area
            type="monotone"
            dataKey="smp"
            stroke="#22d3ee"
            strokeWidth={2}
            fill="url(#smpFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
