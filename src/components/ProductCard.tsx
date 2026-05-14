import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(11,31,58,0.18)]"
    >
      <div className="relative bg-bone-100 p-6">
        <ProductImage name={product.name} category={product.category} />
        {product.badge && (
          <span className="absolute right-7 top-7 rounded-full bg-ink-900 px-3 py-1 text-[10px] uppercase tracking-widerish text-bone-50">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-widerish text-clinic-600">
            {product.category}
          </span>
          <span className="text-[11px] tabular-nums text-silver-400">
            {product.servingFormat}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-ink-900">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed text-silver-500 line-clamp-2">
          {product.shortPositioning}
        </p>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-widerish text-silver-400">
            Core mechanisms
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.coreMechanisms.slice(0, 3).map((m) => (
              <span key={m} className="chip">
                {m}
              </span>
            ))}
            {product.coreMechanisms.length > 3 && (
              <span className="chip">+{product.coreMechanisms.length - 3}</span>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-widerish text-silver-400">
            Key ingredients
          </p>
          <p className="text-sm text-ink-700">
            {product.keyIngredients.slice(0, 3).join(" · ")}
            {product.keyIngredients.length > 3 ? " …" : ""}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-silver-100 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-widerish text-silver-400">
              ราคา
            </p>
            <p className="text-lg font-semibold text-ink-900 tabular-nums">
              {product.price}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 transition group-hover:gap-2.5">
            ดูรายละเอียด
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
