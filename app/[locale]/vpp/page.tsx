import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { VPPParticipationFlow } from "@/components/diagrams/VPPParticipationFlow";

export default async function VppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("vpp");

  const loc = locale as "ko" | "en";

  const stepLabels = [
    t("flowStep1"),
    t("flowStep2"),
    t("flowStep3"),
    t("flowStep4"),
    t("flowStep5"),
  ].map((raw) => {
    const [label, ...rest] = raw.split(" — ");
    return { label, detail: rest.join(" — ") || "" };
  });
  void loc;

  return (
    <>
      <Section eyebrow="VPP" title={t("title")} lead={t("lead")} />

      <Section title={t("typesTitle")}>
        <div className="grid gap-4 md:grid-cols-3">
          <Card title={t("typeSolar")} accent="solar">
            <p>{t("typeSolarDesc")}</p>
          </Card>
          <Card title={t("typeEss")} accent="ess">
            <p>{t("typeEssDesc")}</p>
          </Card>
          <Card title={t("typeDr")} accent="dr">
            <p>{t("typeDrDesc")}</p>
          </Card>
        </div>
      </Section>

      <Section title={t("flowTitle")}>
        <VPPParticipationFlow steps={stepLabels} />
      </Section>

      <Section title={t("aggregatorTitle")}>
        <div className="grid gap-4 md:grid-cols-3">
          <Card title={t("aggregator1")} accent="cyan">
            <p className="sr-only">forecast</p>
          </Card>
          <Card title={t("aggregator2")} accent="blue">
            <p className="sr-only">ops</p>
          </Card>
          <Card title={t("aggregator3")} accent="solar">
            <p className="sr-only">settlement</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
