import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getOption7Products } from "@/data/option7-overrides";

const skuCode: Record<string, string> = {
  "hair-vitamin": "F-001",
  "advanced-hair-serum": "F-002",
  probiotic: "F-003",
};

const tier: Record<string, string> = {
  "hair-vitamin": "Internal",
  "advanced-hair-serum": "Topical",
  probiotic: "Microbiome",
};

export default function Option7ProductArchitecture() {
  const products = getOption7Products();

  return (
    <div className="overflow-hidden rounded-sm border border-[#E5EAF0] bg-white">
      {/* Header */}
      <div className="grid grid-cols-[1.4fr_1.6fr_1.6fr_auto] gap-3 border-b border-[#E5EAF0] bg-[#0C1B33] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white md:gap-6">
        <div>Product</div>
        <div className="hidden md:block">Core mechanism</div>
        <div className="hidden lg:block">Hero ingredient</div>
        <div className="text-right">
          <span className="text-[#E53935]">View</span>
        </div>
      </div>

      <ul>
        {products.map((p) => {
          const code = skuCode[p.slug];
          const t = tier[p.slug];
          return (
            <li
              key={p.slug}
              className="grid grid-cols-1 gap-3 border-b border-[#E5EAF0] px-6 py-6 transition last:border-b-0 hover:bg-[#F6F8FA] md:grid-cols-[1.4fr_1.6fr_1.6fr_auto] md:gap-6 md:py-7"
            >
              {/* Product col */}
              <div>
                <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.06em]">
                  <span
                    className="bg-[#0C1B33] px-1.5 py-[2px] text-white"
                    style={{ borderLeft: `3px solid ${p.accentColor}` }}
                  >
                    {code}
                  </span>
                  <span style={{ color: p.accentColor }}>{p.brandLabel}</span>
                </div>
                <h3 className="mt-2 text-[18px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0C1B33] md:text-[19px]">
                  {p.displayNameTH}
                </h3>
                <div className="mt-1 text-[12.5px] font-medium text-[#4A5567]">
                  {p.howToUse} · {p.duration}
                </div>
                <div className="mt-2 flex items-center gap-2 text-[10.5px]">
                  <span className="rounded-sm bg-[#F6F8FA] px-2 py-0.5 font-bold uppercase tracking-[0.05em] text-[#4A5567]">
                    {p.notification.type === "cosmetic"
                      ? "เลขจดแจ้ง"
                      : "เลขสารบบ"}
                  </span>
                  <span className="font-mono font-semibold text-[#0C1B33]">
                    {p.notification.number}
                  </span>
                </div>

                {/* mobile inline */}
                <div className="mt-3 space-y-2 md:hidden">
                  <div>
                    <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                      Mechanism
                    </div>
                    <div className="mt-0.5 text-[12.5px] font-semibold text-[#0C1B33]">
                      {p.coreMechanisms.slice(0, 3).join(" · ")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                      Hero ingredient
                    </div>
                    <div className="mt-0.5 text-[12.5px] font-semibold text-[#0C1B33]">
                      {p.heroIngredients.slice(0, 2).join(" · ")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mechanism col (md+) */}
              <div className="hidden md:block">
                <ul className="space-y-2">
                  {p.coreMechanisms.slice(0, 4).map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2.5 text-[13.5px] font-semibold text-[#0C1B33]"
                    >
                      <span
                        className="inline-block h-[3px] w-3.5"
                        style={{ backgroundColor: p.accentColor }}
                        aria-hidden
                      />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hero ingredient col (lg+) */}
              <div className="hidden lg:block">
                <ul className="space-y-1">
                  {p.heroIngredients.map((h) => (
                    <li
                      key={h}
                      className="text-[13.5px] font-semibold leading-[1.55] text-[#0C1B33]"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                  Tier · {t}
                </div>
              </div>

              {/* Action col */}
              <div className="flex items-start justify-end md:items-center">
                <Link
                  to={`/option7/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#0C1B33] bg-white px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#0C1B33] transition hover:bg-[#0C1B33] hover:text-white"
                >
                  Detail
                  <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
