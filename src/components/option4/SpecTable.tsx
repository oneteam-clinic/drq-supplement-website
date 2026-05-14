import type { Product } from "@/types/product";

interface Props {
  product: Product;
  compact?: boolean;
}

export default function SpecTable({ product, compact = false }: Props) {
  return (
    <div className="overflow-hidden border border-[#0F172A]/20 bg-white">
      <div className="grid grid-cols-[36px_1.6fr_1.6fr_0.7fr_0.9fr_1fr] gap-px bg-[#0F172A]/15 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
        <div className="bg-[#0F172A] px-3 py-2.5 text-center">№</div>
        <div className="bg-[#0F172A] px-3 py-2.5">Ingredient</div>
        <div className="bg-[#0F172A] px-3 py-2.5">Mechanism</div>
        <div className="bg-[#0F172A] px-3 py-2.5">Evidence</div>
        <div className="bg-[#0F172A] px-3 py-2.5">Dose</div>
        <div className="bg-[#0F172A] px-3 py-2.5">Role</div>
      </div>
      <ul>
        {(compact
          ? product.ingredientTable.slice(0, 5)
          : product.ingredientTable
        ).map((row, i) => (
          <li
            key={i}
            className="grid grid-cols-[36px_1.6fr_1.6fr_0.7fr_0.9fr_1fr] gap-px bg-[#E2E8F0] text-[12px] text-[#0F172A]"
          >
            <div className="bg-[#F8FAFC] px-3 py-3 text-center font-mono text-[10px] text-[#94A3B8]">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="bg-white px-3 py-3 font-medium">{row.name}</div>
            <div className="bg-white px-3 py-3 text-[#475569]">
              {row.mechanism}
            </div>
            <div className="bg-white px-3 py-3">
              <span
                className={[
                  "inline-block rounded-sm px-1.5 py-[2px] font-mono text-[9px] uppercase tracking-wider",
                  row.evidence === "Strong"
                    ? "bg-[#0D9488] text-white"
                    : row.evidence === "Moderate"
                    ? "bg-[#5EEAD4] text-[#0F172A]"
                    : "bg-[#CBD5E1] text-[#0F172A]",
                ].join(" ")}
              >
                {row.evidence}
              </span>
            </div>
            <div className="bg-white px-3 py-3 font-mono text-[11px] text-[#475569]">
              {row.dosePolicy}
            </div>
            <div className="bg-white px-3 py-3 text-[#475569]">
              {row.perceptionRole}
            </div>
          </li>
        ))}
      </ul>
      {compact && product.ingredientTable.length > 5 && (
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
          + {product.ingredientTable.length - 5} more · open full data sheet
        </div>
      )}
    </div>
  );
}
