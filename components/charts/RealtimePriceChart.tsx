"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { sampleRealtimeDay } from "@/data/sample-realtime";

export function RealtimePriceChart({ locale }: { locale: "ko" | "en" }) {
  const dayAheadLabel = locale === "ko" ? "하루전 SMP" : "Day-ahead SMP";
  const realTimeLabel = locale === "ko" ? "실시간 가격" : "Real-time price";

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={sampleRealtimeDay}
          margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            interval={11}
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
            formatter={(v: number) => `${v} KRW/kWh`}
            labelStyle={{ color: "#cbd5e1" }}
          />
          <Legend
            wrapperStyle={{ color: "#cbd5e1", fontSize: 12 }}
            iconType="plainline"
          />
          <Line
            type="stepAfter"
            dataKey="dayAhead"
            name={dayAheadLabel}
            stroke="#94a3b8"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="realTime"
            name={realTimeLabel}
            stroke="#22d3ee"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
