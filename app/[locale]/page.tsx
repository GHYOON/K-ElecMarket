import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { SMPChart } from "@/components/charts/SMPChart";
import { smpHeadline } from "@/data/sample-smp";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container py-20 md:py-28">
          <p className="eyebrow">{t("heroEyebrow")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            {t("heroSubtitle")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/market" className="btn-primary">
              {t("ctaMarket")}
            </Link>
            <Link href="/revenue" className="btn-ghost">
              {t("ctaSimulator")}
            </Link>
          </div>
        </div>
      </section>

      <Section
        eyebrow="SNAPSHOT"
        title={t("statsTitle")}
        lead={tc("sampleDataNotice")}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Stat
            label={t("stat1Label")}
            value={smpHeadline.avgKrwPerKwh}
            suffix="KRW/kWh"
            accent="cyan"
          />
          <Stat
            label={t("stat2Label")}
            value={`±${smpHeadline.maxKrwPerKwh - smpHeadline.minKrwPerKwh}`}
            suffix="KRW/kWh"
            accent="solar"
          />
          <Stat
            label={t("stat3Label")}
            value={t("stat3Value")}
            accent="blue"
          />
        </div>
        <div className="surface mt-6 p-5">
          <SMPChart />
        </div>
      </Section>

      <Section title={t("cardsTitle")}>
        <div className="grid gap-4 md:grid-cols-3">
          <Card eyebrow="MARKET" title={t("card1Title")} accent="blue">
            <p>{t("card1Desc")}</p>
            <div className="mt-4">
              <Link
                href="/market"
                className="text-sm font-semibold text-power-cyan hover:underline"
              >
                {tc("learnMore")} →
              </Link>
            </div>
          </Card>
          <Card eyebrow="REAL-TIME" title={t("card2Title")} accent="cyan">
            <p>{t("card2Desc")}</p>
            <div className="mt-4">
              <Link
                href="/real-time"
                className="text-sm font-semibold text-power-cyan hover:underline"
              >
                {tc("learnMore")} →
              </Link>
            </div>
          </Card>
          <Card eyebrow="REVENUE" title={t("card3Title")} accent="solar">
            <p>{t("card3Desc")}</p>
            <div className="mt-4">
              <Link
                href="/revenue"
                className="text-sm font-semibold text-power-cyan hover:underline"
              >
                {tc("learnMore")} →
              </Link>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
