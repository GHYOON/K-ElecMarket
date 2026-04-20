// 교육용 예시 데이터 — 실제 정산치 아님 / Illustrative sample, not actual settlement.
// Generated deterministically: day-ahead baseline is the hourly SMP stretched to
// 96 (15-min) intervals; real-time is baseline plus a deterministic volatility
// pattern that amplifies around evening ramp and solar noon dip.

import { sampleHourlySmp } from "./sample-smp";

export type IntervalPrice = {
  /** 15-min interval index, 0..95 */
  idx: number;
  /** "HH:MM" */
  time: string;
  dayAhead: number;
  realTime: number;
};

function pseudoNoise(i: number): number {
  // deterministic wiggle in [-1, 1]
  const x = Math.sin(i * 1.37) + Math.sin(i * 0.53 + 0.9) * 0.6;
  return x / 1.6;
}

export const sampleRealtimeDay: IntervalPrice[] = Array.from(
  { length: 96 },
  (_, idx) => {
    const hour = Math.floor(idx / 4);
    const dayAhead = sampleHourlySmp[hour].smp;

    // Amplify around evening ramp (16-20h) and noon dip (11-14h)
    const hourAmp =
      hour >= 16 && hour <= 20
        ? 18
        : hour >= 11 && hour <= 14
          ? 14
          : hour >= 6 && hour <= 8
            ? 10
            : 6;

    const delta = pseudoNoise(idx) * hourAmp;
    const realTime = Math.max(40, Math.round(dayAhead + delta));

    const h = String(hour).padStart(2, "0");
    const m = String((idx % 4) * 15).padStart(2, "0");

    return { idx, time: `${h}:${m}`, dayAhead, realTime };
  },
);
