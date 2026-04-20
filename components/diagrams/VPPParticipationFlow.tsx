type Step = { label: string; detail: string };

export function VPPParticipationFlow({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {steps.map((step, idx) => (
        <li
          key={step.label}
          className="surface relative flex flex-col gap-2 p-4"
        >
          <span className="text-xs font-semibold text-power-cyan">
            STEP {idx + 1}
          </span>
          <p className="text-sm font-semibold text-white">{step.label}</p>
          <p className="text-xs leading-relaxed text-slate-400">{step.detail}</p>
          {idx < steps.length - 1 ? (
            <span
              aria-hidden
              className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-power-cyan md:block"
            >
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
