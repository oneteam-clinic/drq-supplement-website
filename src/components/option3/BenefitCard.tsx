import type { Product } from "@/types/product";
import { ArrowRight, Check } from "lucide-react";

interface Props {
  product: Product;
}

const accent: Record<Product["category"], { bg: string; chip: string; from: string }> = {
  Hair: { bg: "from-[#EAF1FA]", chip: "bg-[#7AA9D8]", from: "#7AA9D8" },
  Gut: { bg: "from-[#E6EFE8]", chip: "bg-[#A8C5B5]", from: "#A8C5B5" },
  Topical: { bg: "from-[#F0E9F4]", chip: "bg-[#A89AC0]", from: "#A89AC0" },
  Skin: { bg: "from-[#F5E9F0]", chip: "bg-[#C089A8]", from: "#C089A8" },
  Sleep: { bg: "from-[#E8E4F0]", chip: "bg-[#7A6BA0]", from: "#7A6BA0" },
  Immune: { bg: "from-[#E6F2EA]", chip: "bg-[#5A8A6B]", from: "#5A8A6B" },
};

export default function BenefitCard({ product }: Props) {
  const c = accent[product.category];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#EDE6DA] bg-white shadow-[0_1px_2px_rgba(39,66,92,0.04),0_10px_30px_rgba(39,66,92,0.06)] transition hover:-translate-y-0.5">
      {/* Visual */}
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${c.bg} to-white`}
      >
        <div className="absolute inset-0 grain opacity-40" />
        <svg
          viewBox="0 0 240 240"
          className="absolute left-1/2 top-1/2 h-[68%] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <rect x="80" y="20" width="80" height="36" rx="8" fill={c.from} opacity="0.85" />
          <rect
            x="55"
            y="56"
            width="130"
            height="170"
            rx="22"
            fill="white"
            stroke={c.from}
            strokeOpacity="0.2"
          />
          <text
            x="120"
            y="135"
            textAnchor="middle"
            fontFamily="Inter, system-ui"
            fontWeight="700"
            fontSize="22"
            fill="#27425C"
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
            fill="#27425C"
            opacity="0.6"
            letterSpacing="3"
          >
            {product.category.toUpperCase()}
          </text>
        </svg>

        <span
          className={`absolute left-4 top-4 inline-flex items-center gap-1 rounded-full ${c.chip} px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white`}
        >
          {product.badge ?? "Smart Pick"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
          {product.category === "Hair"
            ? "เส้นผม · ภายใน"
            : product.category === "Gut"
            ? "ลำไส้ · daily"
            : "ผิว · topical"}
        </div>
        <h3 className="mt-1.5 text-[18px] font-semibold leading-tight text-[#27425C]">
          {product.name}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
          {product.shortPositioning}
        </p>

        <ul className="mt-4 space-y-1.5 text-[12px] text-[#27425C]">
          {product.coreMechanisms.slice(0, 3).map((m) => (
            <li key={m} className="flex items-center gap-2">
              <Check size={13} className="text-[#7AA9D8]" />
              {m}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#A0958B]">
                เริ่มต้น
              </div>
              <div className="text-[20px] font-semibold text-[#27425C]">
                {product.price}
              </div>
            </div>
            <a
              href={`/option3/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#27425C] px-4 py-2.5 text-[12px] font-medium text-white transition hover:bg-[#1B2F45]"
            >
              ดูรายละเอียด
              <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
