import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { SMPChart } from "@/components/charts/SMPChart";
import { MarketFlowDiagram } from "@/components/diagrams/MarketFlowDiagram";
import { RelatedTerms } from "@/components/ui/RelatedTerms";
import { participants } from "@/data/market-participants";

const accentMap = {
  blue: "blue",
  cyan: "cyan",
  solar: "solar",
  ess: "ess",
  dr: "dr",
  slate: "none",
} as const;

export default async function MarketPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("market");
  const tc = await getTranslations("common");
  const loc = locale as "ko" | "en";

  const diagramLabels =
    loc === "ko"
      ? {
          generators: "발전사업자",
          kpx: "KPX",
          kepco: "KEPCO",
          vpp: "VPP",
          consumers: "최종 소비자",
          dr: "수요반응 자원",
          bid: "입찰",
          dispatch: "급전 지시",
          settle: "정산",
          resell: "구매",
          aggregate: "집합",
          pay: "요금",
        }
      : {
          generators: "Generators",
          kpx: "KPX",
          kepco: "KEPCO",
          vpp: "VPP",
          consumers: "End users",
          dr: "DR resources",
          bid: "Bid",
          dispatch: "Dispatch",
          settle: "Settle",
          resell: "Purchase",
          aggregate: "Aggregate",
          pay: "Tariff",
        };

  return (
    <>
      <Section eyebrow="MARKET" title={t("title")} lead={t("lead")}>
        <div className="surface p-5">
          <MarketFlowDiagram labels={diagramLabels} />
        </div>
      </Section>

      <Section title={t("participantsTitle")}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {participants.map((p) => (
            <Card
              key={p.key}
              title={p.name[loc]}
              accent={accentMap[p.accent]}
            >
              <p>{p.role[loc]}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={t("structureTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          <Card title={t("marketsDayAheadTitle")} accent="blue">
            <p>{t("marketsDayAheadBody")}</p>
          </Card>
          <Card title={t("marketsRealTimeTitle")} accent="cyan">
            <p>{t("marketsRealTimeBody")}</p>
          </Card>
          <Card title={t("marketsAncillaryTitle")} accent="ess">
            <p>{t("marketsAncillaryBody")}</p>
          </Card>
          <Card title={t("marketsCapacityTitle")} accent="solar">
            <p>{t("marketsCapacityBody")}</p>
          </Card>
        </div>
      </Section>

      <Section title={t("smpTitle")} lead={t("smpBody")}>
        <div className="surface p-5">
          <p className="mb-2 text-sm font-semibold text-white">
            {t("smpChartTitle")}
          </p>
          <SMPChart />
          <p className="mt-3 text-xs text-slate-500">
            {tc("sampleDataNotice")}
          </p>
        </div>
        <RelatedTerms
          terms={["smp", "cbp", "rec", "ppa"]}
          locale={loc}
          label={tc("relatedTerms")}
        />
      </Section>
    </>
  );
}
