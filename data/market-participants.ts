export type ParticipantKey =
  | "kpx"
  | "kepco"
  | "genco"
  | "retailer"
  | "vpp"
  | "consumer";

export type Participant = {
  key: ParticipantKey;
  name: { ko: string; en: string };
  role: { ko: string; en: string };
  accent: "blue" | "cyan" | "solar" | "ess" | "dr" | "slate";
};

export const participants: Participant[] = [
  {
    key: "kpx",
    name: { ko: "전력거래소 (KPX)", en: "Korea Power Exchange (KPX)" },
    role: {
      ko: "시장 운영자 — 입찰 매칭, 급전 지시, 정산",
      en: "Market operator — bid matching, dispatch, settlement",
    },
    accent: "cyan",
  },
  {
    key: "kepco",
    name: { ko: "한전 (KEPCO)", en: "KEPCO" },
    role: {
      ko: "단일 구매자 — 전력 구매 후 최종소비자 판매",
      en: "Single buyer — purchases power and sells to end users",
    },
    accent: "blue",
  },
  {
    key: "genco",
    name: { ko: "발전사업자", en: "Generators" },
    role: {
      ko: "원자력·석탄·LNG·재생 등 도매시장 공급 주체",
      en: "Nuclear, coal, LNG, renewables — supply into the pool",
    },
    accent: "slate",
  },
  {
    key: "retailer",
    name: { ko: "전력 판매사업자", en: "Retailers" },
    role: {
      ko: "특정 고객 대상 PPA·직접거래 확대 중",
      en: "PPAs and direct-to-customer contracts, growing quickly",
    },
    accent: "slate",
  },
  {
    key: "vpp",
    name: { ko: "VPP / 애그리게이터", en: "VPP / Aggregators" },
    role: {
      ko: "분산자원을 집합해 도매시장에 단일 주체로 입찰·정산",
      en: "Aggregate distributed resources to bid & settle as one",
    },
    accent: "solar",
  },
  {
    key: "consumer",
    name: { ko: "최종 소비자 · 수요자원", en: "End users & DR resources" },
    role: {
      ko: "수요반응 참여 시 시장 측 자원으로 전환",
      en: "Become market-side resources when enrolled in DR",
    },
    accent: "dr",
  },
];
