import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { categoryAccent } from "@/components/option6/categoryColors";

interface Props {
  product: Product;
}

const categoryDomainLabel: Record<Product["category"], string> = {
  Hair: "เส้นผม · ภายใน",
  Gut: "ลำไส้ · daily",
  Topical: "หนังศีรษะ · topical",
  Skin: "ผิว · ภายใน",
  Sleep: "นอน · recovery",
  Immune: "ภูมิ · daily",
};

export default function Option6BenefitCard({ product }: Props) {
  const c = categoryAccent[product.category];
  return (
    <Link
      to={`/option6/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#0F1B30]/8 bg-white shadow-[0_1px_2px_rgba(15,27,48,0.04),0_10px_30px_rgba(15,27,48,0.06)] transition hover:-translate-y-0.5"
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${c.bgFrom} to-white`}
      >
        <div className="absolute inset-0 grain opacity-40" />
        <svg
          viewBox="0 0 240 240"
          className="absolute left-1/2 top-1/2 h-[68%] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <rect x="80" y="20" width="80" height="36" rx="8" fill={c.ink} opacity="0.85" />
          <rect
            x="55"
            y="56"
            width="130"
            height="170"
            rx="22"
            fill="white"
            stroke={c.ink}
            strokeOpacity="0.2"
          />
          <text
            x="120"
            y="135"
            textAnchor="middle"
            fontFamily="Inter, system-ui"
            fontWeight="600"
            fontSize="22"
            fill="#0F1B30"
          >
            Dr.Q
          </text>
          <text
            x="120"
            y="158"
            textAnchor="middle"
            fontFamily="Inter, system-ui"
            fontWeight="500"
            fontSize="9"
            fill="#0F1B30"
            opacity="0.55"
            letterSpacing="3"
          >
            {product.category.toUpperCase()}
          </text>
        </svg>

        {product.badge && (
          <span
            className={`absolute left-4 top-4 inline-flex items-center gap-1 rounded-full ${c.chip} px-3 py-1 text-[10px] font-semibold uppercase tracking-widerish`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
          {categoryDomainLabel[product.category]}
        </div>
        <h3 className="mt-1.5 font-display text-[18px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
          {product.name}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
          {product.shortPositioning}
        </p>

        <ul className="mt-4 space-y-1.5 text-[12px] text-[#0F1B30]">
          {product.coreMechanisms.slice(0, 3).map((m) => (
            <li key={m} className="flex items-center gap-2">
              <Check size={13} style={{ color: c.ink }} />
              {m}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widerish text-[#A0958B]">
                เริ่มต้น
              </div>
              <div className="font-display text-[22px] font-semibold tracking-tightish text-[#0F1B30]">
                {product.price}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B30] px-4 py-2.5 text-[12px] font-medium text-white transition group-hover:bg-[#1B2F50]">
              ดูรายละเอียด
              <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
