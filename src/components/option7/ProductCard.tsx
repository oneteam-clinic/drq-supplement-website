import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Option7Product } from "@/data/option7-overrides";
import BottlePackshot from "@/components/option7/BottlePackshot";

interface Props {
  product: Option7Product;
  variant?: "default" | "hero";
}

const badgeLabel: Record<string, string> = {
  "hair-vitamin": "Hair from Within",
  "advanced-hair-serum": "Triple-Active",
  probiotic: "Gut Balance",
};

export default function Option7ProductCard({ product, variant = "default" }: Props) {
  const accent = product.accentColor;
  const badge = badgeLabel[product.slug];

  if (variant === "hero") {
    return (
      <Link
        to={`/option7/products/${product.slug}`}
        className="group block overflow-hidden rounded-xl border border-[#E5EAF0] bg-white transition hover:border-[#0C1B33]/30 hover:shadow-[0_4px_8px_rgba(12,27,51,0.04),0_28px_56px_rgba(12,27,51,0.10)]"
      >
        <div
          className="relative aspect-[5/5] overflow-hidden"
          style={{
            background: `linear-gradient(to bottom, ${product.pastelColor}, #FFFFFF 65%)`,
          }}
        >
          <BottlePackshot product={product} size="lg" />
          <span
            className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] shadow-[0_1px_2px_rgba(12,27,51,0.06)]"
            style={{ color: accent }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            {badge}
          </span>
        </div>
        <div className="p-7">
          <div
            className="text-[11px] font-bold uppercase tracking-[0.06em]"
            style={{ color: accent }}
          >
            {product.brandLabel}
          </div>
          <h3 className="mt-2 text-[24px] font-bold leading-[1.1] tracking-[-0.015em] text-[#0C1B33]">
            {product.displayNameTH}
          </h3>
          <div className="mt-1 text-[12px] font-semibold text-[#97A0AD]">
            {product.fullName}
          </div>
          <p className="mt-3 text-[13.5px] font-medium leading-[1.6] text-[#4A5567]">
            {product.taglineTH}
          </p>
          <div className="mt-6 flex items-end justify-between border-t border-[#E5EAF0] pt-5">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
              {product.notification.type === "cosmetic" ? "เลขจดแจ้ง" : "เลขสารบบ"}
              <div className="mt-0.5 font-mono text-[12px] font-bold text-[#0C1B33]">
                {product.notification.number}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0C1B33] transition group-hover:gap-2">
              ดูรายละเอียด
              <ArrowRight size={15} strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Default card — bigger packshot, less text, commercial CTA
  return (
    <Link
      to={`/option7/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5EAF0] bg-white transition hover:border-[#0C1B33]/30 hover:shadow-[0_4px_8px_rgba(12,27,51,0.04),0_24px_52px_rgba(12,27,51,0.10)]"
    >
      {/* Product packshot — taller, commercial */}
      <div
        className="relative aspect-[4/5] overflow-hidden"
        style={{
          background: `linear-gradient(to bottom, ${product.pastelColor}, #FFFFFF 75%)`,
        }}
      >
        <BottlePackshot product={product} size="lg" />

        {/* Commercial badge top-left */}
        <span
          className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] shadow-[0_1px_2px_rgba(12,27,51,0.06)]"
          style={{ color: accent }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {badge}
        </span>
      </div>

      {/* Body — scannable */}
      <div className="flex flex-1 flex-col p-7">
        <div
          className="text-[11px] font-bold uppercase tracking-[0.06em]"
          style={{ color: accent }}
        >
          {product.brandLabel}
        </div>

        <h3 className="mt-2 text-[22px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0C1B33]">
          {product.displayNameTH}
        </h3>

        <div className="mt-1 text-[11.5px] font-semibold text-[#97A0AD]">
          {product.fullName}
        </div>

        <p className="mt-3.5 text-[13.5px] font-medium leading-[1.6] text-[#4A5567]">
          {product.taglineTH}
        </p>

        {/* Hero ingredient — short chips (max 2) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.heroIngredients.slice(0, 2).map((ing) => (
            <span
              key={ing}
              className="rounded-full bg-[#F6F8FA] px-2.5 py-1 text-[11px] font-semibold text-[#0C1B33]"
            >
              {ing}
            </span>
          ))}
        </div>

        {/* TFDA + CTA — bigger commercial button */}
        <div className="mt-auto flex items-end justify-between border-t border-[#E5EAF0] pt-5">
          <div className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
            {product.notification.type === "cosmetic" ? "เลขจดแจ้ง" : "เลขสารบบ"}
            <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#0C1B33]">
              {product.notification.number}
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0C1B33] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_1px_2px_rgba(12,27,51,0.06)] transition group-hover:bg-[#1B2F50]">
            ดูรายละเอียด
            <ArrowRight size={14} strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
