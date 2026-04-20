import type { ReactNode } from "react";

type Props = {
  title?: ReactNode;
  eyebrow?: ReactNode;
  children: ReactNode;
  className?: string;
  accent?: "blue" | "cyan" | "solar" | "ess" | "dr" | "none";
};

const accentBar: Record<NonNullable<Props["accent"]>, string> = {
  blue: "bg-power-blue",
  cyan: "bg-power-cyan",
  solar: "bg-power-solar",
  ess: "bg-power-ess",
  dr: "bg-power-dr",
  none: "bg-white/10",
};

export function Card({ title, eyebrow, children, className, accent = "none" }: Props) {
  return (
    <div className={`surface relative overflow-hidden p-6 ${className ?? ""}`}>
      <span
        aria-hidden
        className={`absolute left-0 top-0 h-full w-1 ${accentBar[accent]}`}
      />
      {eyebrow ? <p className="eyebrow mb-2">{eyebrow}</p> : null}
      {title ? (
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      ) : null}
      <div className="text-sm leading-relaxed text-slate-300">{children}</div>
    </div>
  );
}
