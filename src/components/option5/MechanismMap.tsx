export default function Option5MechanismMap() {
  const nodes = [
    { id: "evidence", label: "Evidence", x: 50, y: 18 },
    { id: "mechanism", label: "Mechanism", x: 12, y: 50 },
    { id: "dose", label: "Dose", x: 88, y: 50 },
    { id: "formula", label: "Formula", x: 32, y: 84 },
    { id: "perception", label: "Perception", x: 68, y: 84 },
  ];
  const edges: [string, string][] = [
    ["evidence", "mechanism"],
    ["evidence", "dose"],
    ["mechanism", "formula"],
    ["dose", "formula"],
    ["dose", "perception"],
    ["formula", "perception"],
    ["mechanism", "dose"],
  ];
  const idx = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#0F1B30]/10 bg-white p-7 shadow-[0_1px_2px_rgba(15,27,48,0.04),0_10px_30px_rgba(15,27,48,0.06)]">
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-[#E8EFF8]/80 to-transparent blur-2xl" />
      <div className="relative flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#3A6EA5]">
          Mechanism Map · Sample
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5A6478]">
          v1.0
        </span>
      </div>

      <svg
        viewBox="0 0 360 220"
        className="relative mt-4 aspect-[16/10] w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3A6EA5" />
            <stop offset="100%" stopColor="#1F4677" />
          </radialGradient>
        </defs>
        {edges.map(([a, b], i) => {
          const na = idx[a];
          const nb = idx[b];
          return (
            <line
              key={i}
              x1={(na.x / 100) * 360}
              y1={(na.y / 100) * 220}
              x2={(nb.x / 100) * 360}
              y2={(nb.y / 100) * 220}
              stroke="#0F1B30"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
          );
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={(n.x / 100) * 360}
              cy={(n.y / 100) * 220}
              r="9"
              fill="url(#nodeGrad)"
            />
            <circle
              cx={(n.x / 100) * 360}
              cy={(n.y / 100) * 220}
              r="14"
              fill="none"
              stroke="#3A6EA5"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <text
              x={(n.x / 100) * 360}
              y={(n.y / 100) * 220 + (n.y > 70 ? 28 : -14)}
              textAnchor="middle"
              fontFamily="Inter, system-ui"
              fontSize="11"
              fontWeight="600"
              fill="#0F1B30"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
