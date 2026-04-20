export type TimelineEvent = {
  date: string;
  label: { ko: string; en: string };
  detail: { ko: string; en: string };
  highlight?: boolean;
};

export const jejuTimeline: TimelineEvent[] = [
  {
    date: "2023.Q4",
    label: {
      ko: "재생에너지 입찰제도 준비",
      en: "Renewable bidding rules prepared",
    },
    detail: {
      ko: "제주 재생에너지 사업자의 입찰 참여 의무화 준비 단계.",
      en: "Preparations to require renewable generators in Jeju to bid into the pool.",
    },
  },
  {
    date: "2024.06.01",
    label: {
      ko: "제주 실시간 전력시장 개시",
      en: "Jeju real-time market launched",
    },
    detail: {
      ko: "15분 단위 실시간 시장 시범 운영 시작, 재생에너지 변동성에 대응.",
      en: "15-minute real-time market begins as a pilot to absorb renewable variability.",
    },
    highlight: true,
  },
  {
    date: "2024.H2",
    label: {
      ko: "임밸런스 정산 본격 적용",
      en: "Imbalance settlement fully applied",
    },
    detail: {
      ko: "예측 오차에 대한 패널티·보상이 본격 반영되며 예측 정확도 경쟁 시작.",
      en: "Penalties/credits for forecast errors drive competition on forecast accuracy.",
    },
  },
  {
    date: "2025",
    label: {
      ko: "보조서비스 시장 정비",
      en: "Ancillary service market refined",
    },
    detail: {
      ko: "주파수조정·예비력 등 보조서비스 상품이 재정비되고 진입 문턱이 낮아짐.",
      en: "Ancillary product definitions refined; lower participation thresholds.",
    },
  },
  {
    date: "2026.H1",
    label: {
      ko: "VPP 정산 체계 적용",
      en: "VPP settlement framework rolls out",
    },
    detail: {
      ko: "VPP가 개별 자원 대신 정산 주체가 되며, 애그리게이터 생태계가 본격화.",
      en: "VPPs become the settlement counterparty to KPX, energizing the aggregator ecosystem.",
    },
    highlight: true,
  },
];
