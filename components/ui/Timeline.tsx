import type { TimelineEvent } from "@/data/jeju-timeline";

type Locale = "ko" | "en";

export function Timeline({
  events,
  locale,
}: {
  events: TimelineEvent[];
  locale: Locale;
}) {
  return (
    <ol className="relative ml-3 space-y-6 border-l border-white/10 pl-6">
      {events.map((ev) => (
        <li key={ev.date} className="relative">
          <span
            aria-hidden
            className={`absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border ${
              ev.highlight
                ? "border-power-cyan bg-power-cyan shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                : "border-white/30 bg-navy-900"
            }`}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-power-cyan">
            {ev.date}
          </p>
          <h4 className="mt-1 text-base font-semibold text-white">
            {ev.label[locale]}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {ev.detail[locale]}
          </p>
        </li>
      ))}
    </ol>
  );
}
