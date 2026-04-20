import type { ReactNode } from "react";

export function Stat({
  label,
  value,
  suffix,
  accent = "cyan",
}: {
  label: ReactNode;
  value: ReactNode;
  suffix?: ReactNode;
  accent?: "cyan" | "blue" | "solar" | "ess";
}) {
  const accentClass: Record<string, string> = {
    cyan: "text-power-cyan",
    blue: "text-power-blue",
    solar: "text-power-solar",
    ess: "text-power-ess",
  };
  return (
    <div className="surface p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className={`text-3xl font-bold ${accentClass[accent]}`}>
          {value}
        </span>
        {suffix ? (
          <span className="text-sm text-slate-400">{suffix}</span>
        ) : null}
      </p>
    </div>
  );
}
