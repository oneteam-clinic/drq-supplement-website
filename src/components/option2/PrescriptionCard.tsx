import type { Product } from "@/types/product";

interface Props {
  product: Product;
  index: number;
}

export default function PrescriptionCard({ product, index }: Props) {
  const code = `F-00${index + 1}`;
  return (
    <article className="relative overflow-hidden rounded-sm border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-[#F4F6FA] px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg italic text-[#1E5A6B]">℞</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Formulation Sheet · {code}
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
            {product.category}
          </span>
        </div>
      </div>

      <div className="px-6 py-7">
        <h3 className="font-serif text-2xl text-[#0E1E36]">{product.name}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          {product.shortPositioning}
        </p>

        <dl className="mt-6 space-y-3 border-y border-dashed border-slate-200 py-5 text-[12px]">
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.16em] text-slate-400">
              Mechanism
            </dt>
            <dd className="text-right text-slate-700">
              {product.coreMechanisms.slice(0, 2).join(" · ")}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.16em] text-slate-400">
              Format
            </dt>
            <dd className="text-right text-slate-700">{product.servingFormat}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.16em] text-slate-400">
              Claim Class
            </dt>
            <dd className="text-right text-slate-700">{product.claimStyle}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
              List Price
            </div>
            <div className="font-serif text-xl text-[#0E1E36]">{product.price}</div>
          </div>
          <a
            href={`/option2/products/${product.slug}`}
            className="rounded-sm border border-[#0E1E36] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0E1E36] transition hover:bg-[#0E1E36] hover:text-white"
          >
            Read Brief →
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#1E5A6B] via-[#7BC0CE] to-transparent" />
    </article>
  );
}
