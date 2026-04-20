import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { VPPParticipationFlow } from "@/components/diagrams/VPPParticipationFlow";
import { RelatedTerms } from "@/components/ui/RelatedTerms";

export default async function VppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("vpp");
  const tc = await getTranslations("common");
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
          {(
            [
              { raw: t("aggregator1"), accent: "cyan" as const },
              { raw: t("aggregator2"), accent: "blue" as const },
              { raw: t("aggregator3"), accent: "solar" as const },
            ]
          ).map(({ raw, accent }) => {
            const [label, ...rest] = raw.split(" — ");
            const detail = rest.join(" — ");
            return (
              <Card key={label} title={label} accent={accent}>
                <p>{detail}</p>
              </Card>
            );
          })}
        </div>
        <RelatedTerms
          terms={["vpp", "aggregator", "dr", "bess", "rec", "ppa"]}
          locale={loc}
          label={tc("relatedTerms")}
        />
      </Section>
    </>
  );
}
