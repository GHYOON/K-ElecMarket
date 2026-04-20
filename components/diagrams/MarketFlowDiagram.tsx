type Labels = {
  generators: string;
  kpx: string;
  kepco: string;
  vpp: string;
  consumers: string;
  dr: string;
  bid: string;
  dispatch: string;
  settle: string;
  resell: string;
  aggregate: string;
  pay: string;
};

export function MarketFlowDiagram({ labels }: { labels: Labels }) {
  return (
    <svg
      viewBox="0 0 720 320"
      className="w-full rounded-xl border border-white/10 bg-navy-900/50 p-2"
      role="img"
      aria-label={`${labels.generators} → ${labels.kpx} → ${labels.kepco} → ${labels.consumers}`}
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
        </marker>
        <marker
          id="arrow-cyan"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#22d3ee" />
        </marker>
      </defs>

      {[
        { x: 40, y: 60, w: 150, h: 60, fill: "#1e2c5e", label: labels.generators },
        { x: 285, y: 20, w: 150, h: 60, fill: "#0e7490", label: labels.kpx },
        { x: 530, y: 60, w: 150, h: 60, fill: "#1d4ed8", label: labels.kepco },
        { x: 40, y: 200, w: 150, h: 60, fill: "#854d0e", label: labels.vpp },
        { x: 285, y: 230, w: 150, h: 60, fill: "#334155", label: labels.dr },
        { x: 530, y: 200, w: 150, h: 60, fill: "#334155", label: labels.consumers },
      ].map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={12}
            ry={12}
            fill={b.fill}
            stroke="rgba(255,255,255,0.15)"
          />
          <text
            x={b.x + b.w / 2}
            y={b.y + b.h / 2 + 4}
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight={600}
          >
            {b.label}
          </text>
        </g>
      ))}

      <g stroke="#22d3ee" strokeWidth={1.8} fill="none">
        <line x1="190" y1="80" x2="285" y2="50" markerEnd="url(#arrow-cyan)" />
        <line x1="435" y1="50" x2="530" y2="80" markerEnd="url(#arrow-cyan)" />
      </g>

      <g stroke="#64748b" strokeWidth={1.5} fill="none">
        <line x1="190" y1="230" x2="285" y2="240" markerEnd="url(#arrow)" />
        <line x1="115" y1="200" x2="115" y2="120" markerEnd="url(#arrow)" />
        <line x1="360" y1="80" x2="360" y2="230" markerEnd="url(#arrow)" />
        <line x1="605" y1="120" x2="605" y2="200" markerEnd="url(#arrow)" />
      </g>

      <g fill="#94a3b8" fontSize="11">
        <text x="210" y="48">{labels.bid}</text>
        <text x="460" y="48">{labels.resell}</text>
        <text x="200" y="226" fill="#facc15">{labels.aggregate}</text>
        <text x="120" y="165">{labels.bid}</text>
        <text x="368" y="160">{labels.dispatch}</text>
        <text x="613" y="165">{labels.pay}</text>
      </g>
    </svg>
  );
}
