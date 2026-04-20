import { Link } from "@/i18n/routing";
import { glossary } from "@/data/glossary";

type Props = {
  terms: string[];
  locale: "ko" | "en";
  label?: string;
};

export function RelatedTerms({ terms, locale, label }: Props) {
  const entries = terms
    .map((id) => glossary.find((g) => g.id === id))
    .filter(Boolean) as (typeof glossary)[number][];
  if (entries.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {label ? (
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </span>
      ) : null}
      {entries.map((entry) => (
        <Link
          key={entry.id}
          href={`/glossary#${entry.id}`}
          className="chip transition hover:border-power-cyan/60 hover:text-power-cyan"
        >
          #{entry.term[locale]}
        </Link>
      ))}
    </div>
  );
}
