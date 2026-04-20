import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, lead, children, className }: Props) {
  return (
    <section id={id} className={`py-14 md:py-20 ${className ?? ""}`}>
      <div className="container">
        <header className={`max-w-3xl space-y-3 ${children ? "mb-8" : ""}`}>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            {title}
          </h2>
          {lead ? (
            <p className="text-base leading-relaxed text-slate-300">{lead}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
