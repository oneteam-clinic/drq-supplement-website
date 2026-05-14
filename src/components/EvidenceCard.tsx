import type { EvidenceLevel } from "@/types/product";

interface EvidenceCardProps {
  ingredient: string;
  mechanism: string;
  evidence: EvidenceLevel;
  dosePolicy: string;
  perceptionRole: string;
}

const evidenceTone: Record<EvidenceLevel, { dot: string; label: string }> = {
  Strong: { dot: "bg-ink-900", label: "หลักฐานเข้ม" },
  Moderate: { dot: "bg-clinic-500", label: "หลักฐานปานกลาง" },
  Emerging: { dot: "bg-signal-amber", label: "หลักฐานเริ่มต้น" },
};

export default function EvidenceCard({
  ingredient,
  mechanism,
  evidence,
  dosePolicy,
  perceptionRole,
}: EvidenceCardProps) {
  const tone = evidenceTone[evidence];
  return (
    <article className="card flex h-full flex-col gap-4 p-6">
      <header className="flex items-start justify-between gap-3">
        <h4 className="text-base font-semibold leading-snug text-ink-900">
          {ingredient}
        </h4>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-silver-200 px-2.5 py-1 text-[10px] uppercase tracking-widerish text-silver-500">
          <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
          {tone.label}
        </span>
      </header>

      <p className="text-sm leading-relaxed text-silver-500">{mechanism}</p>

      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-silver-100 pt-4 text-xs">
        <div>
          <dt className="uppercase tracking-widerish text-silver-400">Dose policy</dt>
          <dd className="mt-1 font-medium text-ink-900">{dosePolicy}</dd>
        </div>
        <div>
          <dt className="uppercase tracking-widerish text-silver-400">Perception role</dt>
          <dd className="mt-1 font-medium text-ink-900">{perceptionRole}</dd>
        </div>
      </dl>
    </article>
  );
}
