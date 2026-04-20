import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { glossary } from "@/data/glossary";

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("glossary");
  const loc = locale as "ko" | "en";

  return (
    <Section eyebrow="GLOSSARY" title={t("title")} lead={t("lead")}>
      <div className="space-y-4">
        {glossary.map((entry) => (
          <article
            key={entry.id}
            id={entry.id}
            className="surface scroll-mt-24 p-5"
          >
            <header className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">
                {entry.term[loc]}
              </h3>
              <span className="chip">#{entry.id}</span>
            </header>
            <p className="mt-2 text-sm font-medium text-power-cyan">
              {entry.short[loc]}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {entry.body[loc]}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
