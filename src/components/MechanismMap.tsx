import type { MechanismNode } from "@/types/product";

interface MechanismMapProps {
  nodes: MechanismNode[];
  outcome?: string;
}

export default function MechanismMap({ nodes, outcome = "ผลลัพธ์ที่ออกแบบ" }: MechanismMapProps) {
  return (
    <div className="card-soft p-6 sm:p-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_auto_220px] lg:items-center">
        <ol className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-4 lg:flex lg:flex-col">
          {nodes.map((node, i) => (
            <li
              key={node.id}
              className="flex items-start gap-4 rounded-xl border border-silver-200 bg-white p-4"
            >
              <span className="num-badge">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-sm font-semibold text-ink-900">{node.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-silver-500">
                  {node.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="hidden lg:flex lg:items-center lg:justify-center">
          <svg width="48" height="80" viewBox="0 0 48 80" aria-hidden>
            <path
              d="M0 40 H40 M30 30 L40 40 L30 50"
              stroke="#0B1F3A"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-2xl bg-ink-900 p-6 text-bone-50 lg:items-start">
          <span className="text-[10px] uppercase tracking-widerish text-clinic-300">
            Outcome
          </span>
          <p className="text-base font-semibold leading-snug">{outcome}</p>
          <p className="text-xs leading-relaxed text-clinic-200">
            ทุก node ถูกออกแบบให้ทำงานเสริมกัน — ไม่ใช่การรวมสารเพื่อให้ฉลากดูเต็ม
          </p>
        </div>
      </div>
    </div>
  );
}
