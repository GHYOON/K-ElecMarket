"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { glossary } from "@/data/glossary";

export function GlossaryLink({
  term,
  children,
}: {
  term: string;
  children?: React.ReactNode;
}) {
  const locale = useLocale() as "ko" | "en";
  const entry = glossary.find((g) => g.id === term);
  if (!entry) return <span>{children ?? term}</span>;

  return (
    <Link
      href={`/glossary#${entry.id}`}
      className="group relative inline-flex items-baseline gap-0.5 border-b border-dashed border-power-cyan/60 text-power-cyan hover:border-power-cyan"
      title={entry.short[locale]}
    >
      <span>{children ?? entry.term[locale]}</span>
    </Link>
  );
}
