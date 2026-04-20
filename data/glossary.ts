export type GlossaryEntry = {
  id: string;
  term: { ko: string; en: string };
  short: { ko: string; en: string };
  body: { ko: string; en: string };
};

export const glossary: GlossaryEntry[] = [
  {
    id: "smp",
    term: { ko: "SMP (계통한계가격)", en: "SMP (System Marginal Price)" },
    short: {
      ko: "매 시간 한계발전기의 변동비로 결정되는 도매 전력가격.",
      en: "Wholesale power price set hourly by the marginal generator's variable cost.",
    },
    body: {
      ko: "한국은 변동비반영시장(CBP)을 채택하고 있어, 수요를 맞추는 데 필요한 가장 비싼 발전기의 변동비가 그 시간의 SMP가 됩니다. 실시간 시장 정산의 기준선입니다.",
      en: "Under Korea's Cost-Based Pool, the variable cost of the most expensive generator needed to meet demand clears as SMP — the baseline for real-time settlement.",
    },
  },
  {
    id: "cbp",
    term: { ko: "CBP (변동비반영시장)", en: "CBP (Cost-Based Pool)" },
    short: {
      ko: "발전기의 변동비를 기준으로 급전·정산하는 의무적 풀 시장 모델.",
      en: "Mandatory pool model that dispatches and settles based on each unit's variable cost.",
    },
    body: {
      ko: "입찰가 대신 사전 등록된 변동비 함수로 급전이 결정되는 구조로, 한국 전력시장의 근간입니다.",
      en: "Dispatch is determined by pre-registered variable-cost functions rather than open bids — the foundation of Korea's wholesale market.",
    },
  },
  {
    id: "imbalance",
    term: { ko: "임밸런스 (Imbalance)", en: "Imbalance" },
    short: {
      ko: "계획값과 실측값의 차이.  예측 오차에 비례해 패널티가 부과됨.",
      en: "The gap between scheduled and metered volume; penalized in proportion to error.",
    },
    body: {
      ko: "실시간 시장의 핵심 개념입니다. VPP는 임밸런스 패널티를 최소화하기 위해 예측 정확도와 ESS·DR 같은 보정 수단에 투자합니다.",
      en: "The central concept of the real-time market. VPPs invest in forecast accuracy and correction tools like ESS/DR to minimize imbalance penalties.",
    },
  },
  {
    id: "dr",
    term: { ko: "수요반응 (DR, Demand Response)", en: "Demand Response (DR)" },
    short: {
      ko: "계통 신호에 따라 수요를 감축·이동해 공급자 역할을 하는 자원.",
      en: "Loads that reduce or shift consumption on grid signals, acting like supply.",
    },
    body: {
      ko: "국내에서는 수요자원 시장(DR 시장)으로 제도화되어 있으며, VPP가 통합 운영하는 주요 자원 중 하나입니다.",
      en: "Formalized in Korea as a demand resource market; one of the primary resource classes VPPs aggregate.",
    },
  },
  {
    id: "bess",
    term: { ko: "BESS / ESS", en: "BESS / ESS" },
    short: {
      ko: "배터리 기반 에너지저장장치. 충전·방전을 통해 시점 간 차익과 임밸런스 보정을 수행.",
      en: "Battery energy storage; charges and discharges to arbitrage and correct imbalance.",
    },
    body: {
      ko: "VPP 포트폴리오에서 예측 오차를 실시간으로 상쇄하고, 저가 시간대에 충전해 고가 시간대에 방전하는 차익 거래의 핵심 자원입니다.",
      en: "Key VPP asset for offsetting forecast errors in real time and for arbitraging between low- and high-price intervals.",
    },
  },
  {
    id: "vpp",
    term: { ko: "VPP (가상발전소)", en: "VPP (Virtual Power Plant)" },
    short: {
      ko: "분산자원을 소프트웨어로 묶어 단일 발전소처럼 시장에 참여하도록 만드는 체계.",
      en: "A software-aggregated portfolio of distributed resources that acts as one market participant.",
    },
    body: {
      ko: "태양광·ESS·DR 등 이질적인 자원을 예측·운영·정산 관점에서 하나로 엮는 체계로, 국내에서는 재생에너지 집합자원 등으로 제도화되어 있습니다.",
      en: "Weaves together heterogeneous assets (solar, ESS, DR) for forecasting, operations and settlement; in Korea it maps onto renewable aggregation and DR schemes.",
    },
  },
  {
    id: "aggregator",
    term: { ko: "애그리게이터 (Aggregator)", en: "Aggregator" },
    short: {
      ko: "VPP를 실제로 운영하는 사업자. 예측·입찰·정산·수익 배분 담당.",
      en: "The operator that runs a VPP — forecasting, bidding, settlement and revenue sharing.",
    },
    body: {
      ko: "애그리게이터의 경쟁력은 (1) 예측 모델, (2) 실시간 운영, (3) 정산·리스크 관리 세 가지에서 드러납니다.",
      en: "Competitive edge comes from forecast accuracy, real-time operations, and settlement/risk management.",
    },
  },
  {
    id: "rec",
    term: { ko: "REC", en: "REC" },
    short: {
      ko: "재생에너지 공급인증서. 에너지 판매와 별도로 거래되는 환경가치 증서.",
      en: "Renewable Energy Certificate — an environmental attribute traded separately from energy.",
    },
    body: {
      ko: "의무이행 대상인 공급사업자가 RPS 의무 이행을 위해 구매하는 인증서로, VPP 수익의 보조 스트림이 될 수 있습니다.",
      en: "Purchased by obligated suppliers for RPS compliance; a potential side-stream in VPP revenue stacks.",
    },
  },
  {
    id: "ppa",
    term: { ko: "PPA (전력구매계약)", en: "PPA" },
    short: {
      ko: "발전사업자와 소비자 간의 장기 전력구매계약.",
      en: "A long-term power purchase contract between a generator and a buyer.",
    },
    body: {
      ko: "기업 RE100 수요와 맞물려 직접 PPA 수요가 늘고 있으며, VPP가 포트폴리오 단위로 PPA를 중개·결합하는 사례도 늘고 있습니다.",
      en: "Corporate RE100 demand is driving direct PPAs; VPPs increasingly bundle portfolios into PPAs.",
    },
  },
];
