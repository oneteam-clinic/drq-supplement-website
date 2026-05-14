import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

const accent: Record<Product["category"], { bg: string; ring: string }> = {
  Hair: { bg: "from-[#E8EFF8]", ring: "#3A6EA5" },
  Gut: { bg: "from-[#E8F0EC]", ring: "#5A8A6B" },
  Topical: { bg: "from-[#F0EAF4]", ring: "#7A6BA0" },
  Skin: { bg: "from-[#F5E9F0]", ring: "#C089A8" },
  Sleep: { bg: "from-[#E8E4F0]", ring: "#7A6BA0" },
  Immune: { bg: "from-[#E6F2EA]", ring: "#5A8A6B" },
};

export default function Option5ProductCard({ product }: Props) {
  const c = accent[product.category];
  return (
    <Link
      to={`/option5/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#0F1B30]/10 bg-white shadow-[0_1px_2px_rgba(15,27,48,0.04),0_8px_32px_rgba(15,27,48,0.06)] transition hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(15,27,48,0.06),0_20px_44px_rgba(15,27,48,0.10)]"
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${c.bg} to-white`}
      >
        <div className="absolute inset-0 grain opacity-40" />
        {product.badge && (
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0F1B30] backdrop-blur">
            {product.badge}
          </span>
        )}
        <svg
          viewBox="0 0 240 240"
          className="absolute left-1/2 top-1/2 h-[72%] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <rect x="80" y="20" width="80" height="36" rx="8" fill={c.ring} opacity="0.85" />
          <rect
            x="55"
            y="56"
            width="130"
            height="170"
            rx="22"
            fill="white"
            stroke={c.ring}
            strokeOpacity="0.25"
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
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6478]">
          {product.category === "Hair"
            ? "เส้นผม · ภายใน"
            : product.category === "Gut"
            ? "ลำไส้ · daily"
            : "หนังศีรษะ · topical"}
        </div>
        <h3 className="mt-1.5 text-[20px] font-semibold leading-tight tracking-tight text-[#0F1B30]">
          {product.name}
        </h3>
        <p className="mt-2.5 text-[13px] leading-relaxed text-[#5A6478]">
          {product.shortPositioning}
        </p>

        <ul className="mt-4 space-y-1.5 text-[12px] text-[#0F1B30]">
          {product.coreMechanisms.slice(0, 3).map((m) => (
            <li key={m} className="flex items-center gap-2">
              <Check size={13} className="text-[#3A6EA5]" />
              {m}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between border-t border-[#0F1B30]/8 pt-5">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#5A6478]">
              เริ่มต้น
            </div>
            <div className="text-[22px] font-semibold text-[#0F1B30]">
              {product.price}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0F1B30] px-4 py-2 text-[12px] font-medium text-white transition group-hover:gap-2 group-hover:bg-[#1B2F50]">
            ดูรายละเอียด
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
