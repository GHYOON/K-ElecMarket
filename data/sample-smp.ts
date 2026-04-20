// 교육용 예시 데이터 — 실제 정산치 아님 / Illustrative sample, not actual settlement.
// Shape inspired by public KPX EPSIS hourly SMP distributions: daytime dip with
// solar-heavy hours, evening peak, shoulder ramp. Values are synthetic.

export type HourlySmp = { hour: number; smp: number };

export const sampleHourlySmp: HourlySmp[] = [
  { hour: 0, smp: 128 },
  { hour: 1, smp: 121 },
  { hour: 2, smp: 117 },
  { hour: 3, smp: 115 },
  { hour: 4, smp: 118 },
  { hour: 5, smp: 124 },
  { hour: 6, smp: 138 },
  { hour: 7, smp: 146 },
  { hour: 8, smp: 142 },
  { hour: 9, smp: 128 },
  { hour: 10, smp: 112 },
  { hour: 11, smp: 98 },
  { hour: 12, smp: 92 },
  { hour: 13, smp: 95 },
  { hour: 14, smp: 104 },
  { hour: 15, smp: 118 },
  { hour: 16, smp: 136 },
  { hour: 17, smp: 158 },
  { hour: 18, smp: 176 },
  { hour: 19, smp: 182 },
  { hour: 20, smp: 168 },
  { hour: 21, smp: 152 },
  { hour: 22, smp: 141 },
  { hour: 23, smp: 134 },
];

export const smpHeadline = {
  avgKrwPerKwh: Math.round(
    sampleHourlySmp.reduce((a, b) => a + b.smp, 0) / sampleHourlySmp.length,
  ),
  minKrwPerKwh: Math.min(...sampleHourlySmp.map((d) => d.smp)),
  maxKrwPerKwh: Math.max(...sampleHourlySmp.map((d) => d.smp)),
};
