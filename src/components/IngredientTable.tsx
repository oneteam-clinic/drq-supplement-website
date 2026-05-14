import type { Ingredient } from "@/types/product";

interface IngredientTableProps {
  ingredients: Ingredient[];
}

const evidenceDot: Record<Ingredient["evidence"], string> = {
  Strong: "bg-ink-900",
  Moderate: "bg-clinic-500",
  Emerging: "bg-signal-amber",
};

export default function IngredientTable({ ingredients }: IngredientTableProps) {
  return (
    <div className="card overflow-hidden">
      {/* Desktop table */}
      <table className="hidden w-full border-collapse text-left md:table">
        <thead>
          <tr className="border-b border-silver-200 bg-bone-100/60 text-[11px] uppercase tracking-widerish text-silver-500">
            <th className="px-5 py-4 font-medium">Ingredient</th>
            <th className="px-5 py-4 font-medium">Mechanism</th>
            <th className="px-5 py-4 font-medium">Evidence</th>
            <th className="px-5 py-4 font-medium">Dose policy</th>
            <th className="px-5 py-4 font-medium">Brand role</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map((ing) => (
            <tr key={ing.name} className="border-b border-silver-100 last:border-0">
              <td className="px-5 py-4 align-top">
                <p className="text-sm font-semibold text-ink-900">{ing.name}</p>
                {ing.dose && (
                  <p className="mt-1 text-xs text-silver-400">{ing.dose}</p>
                )}
              </td>
              <td className="px-5 py-4 align-top text-sm text-silver-600">
                {ing.mechanism}
              </td>
              <td className="px-5 py-4 align-top">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-900">
                  <span className={`h-1.5 w-1.5 rounded-full ${evidenceDot[ing.evidence]}`} />
                  {ing.evidence}
                </span>
              </td>
              <td className="px-5 py-4 align-top text-xs font-medium text-ink-900">
                {ing.dosePolicy}
              </td>
              <td className="px-5 py-4 align-top text-xs text-silver-500">
                {ing.perceptionRole}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="md:hidden">
        {ingredients.map((ing) => (
          <li key={ing.name} className="border-b border-silver-100 p-5 last:border-0">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-semibold text-ink-900">{ing.name}</p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-900">
                <span className={`h-1.5 w-1.5 rounded-full ${evidenceDot[ing.evidence]}`} />
                {ing.evidence}
              </span>
            </div>
            <p className="mt-2 text-sm text-silver-600">{ing.mechanism}</p>
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-silver-100 pt-3 text-[11px]">
              <div>
                <p className="uppercase tracking-widerish text-silver-400">Dose</p>
                <p className="mt-0.5 font-medium text-ink-900">{ing.dosePolicy}</p>
              </div>
              <div>
                <p className="uppercase tracking-widerish text-silver-400">Role</p>
                <p className="mt-0.5 font-medium text-ink-900">{ing.perceptionRole}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
