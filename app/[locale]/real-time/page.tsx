import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Timeline } from "@/components/ui/Timeline";
import { RelatedTerms } from "@/components/ui/RelatedTerms";
import { RealtimePriceChart } from "@/components/charts/RealtimePriceChart";
import { jejuTimeline } from "@/data/jeju-timeline";

export default async function RealTimePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("realTime");
  const tc = await getTranslations("common");
  const loc = locale as "ko" | "en";

  const steps = [
    t("mechanicsStep1"),
    t("mechanicsStep2"),
    t("mechanicsStep3"),
    t("mechanicsStep4"),
  ];

  return (
    <>
      <Section eyebrow="REAL-TIME" title={t("title")} lead={t("lead")}>
        <Card title={t("whyTitle")} accent="cyan">
          <p>{t("whyBody")}</p>
        </Card>
      </Section>

      <Section title={t("jejuTitle")} lead={t("jejuBody")}>
        <div className="surface p-6">
          <Timeline events={jejuTimeline} locale={loc} />
        </div>
      </Section>

      <Section title={t("mechanicsTitle")}>
        <ol className="grid gap-3 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={i} className="surface p-4">
              <span className="text-xs font-semibold text-power-cyan">
                T-{steps.length - i}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t("imbalanceTitle")} lead={t("imbalanceBody")}>
        <div className="surface p-5">
          <p className="mb-2 text-sm font-semibold text-white">
            {t("rtChartTitle")}
          </p>
          <RealtimePriceChart locale={loc} />
          <p className="mt-3 text-xs text-slate-500">
            {tc("sampleDataNotice")}
          </p>
        </div>
        <RelatedTerms
          terms={["smp", "imbalance", "vpp", "bess"]}
          locale={loc}
          label={tc("relatedTerms")}
        />
      </Section>
    </>
  );
}
