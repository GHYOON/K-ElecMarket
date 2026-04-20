import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { RevenueSimulator } from "@/components/interactive/RevenueSimulator";
import { RelatedTerms } from "@/components/ui/RelatedTerms";

export default async function RevenuePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("revenue");
  const tc = await getTranslations("common");
  const loc = locale as "ko" | "en";

  return (
    <>
      <Section eyebrow="REVENUE" title={t("title")} lead={t("lead")} />

      <Section title={t("streamsTitle")}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card title={t("streamEnergy")} accent="cyan">
            <p>{t("streamEnergyDesc")}</p>
          </Card>
          <Card title={t("streamCapacity")} accent="blue">
            <p>{t("streamCapacityDesc")}</p>
          </Card>
          <Card title={t("streamAncillary")} accent="ess">
            <p>{t("streamAncillaryDesc")}</p>
          </Card>
          <Card title={t("streamPenalty")} accent="dr">
            <p>{t("streamPenaltyDesc")}</p>
          </Card>
        </div>
      </Section>

      <Section title={t("simulatorTitle")} lead={tc("sampleDataNotice")}>
        <RevenueSimulator />
        <RelatedTerms
          terms={["vpp", "aggregator", "bess", "dr", "rec", "imbalance"]}
          locale={loc}
          label={tc("relatedTerms")}
        />
      </Section>
    </>
  );
}
