import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-white/10 bg-navy-950/60">
      <div className="container flex flex-col gap-2 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl leading-relaxed">{t("disclaimer")}</p>
        <p className="shrink-0 text-slate-500">{t("built")}</p>
      </div>
    </footer>
  );
}
