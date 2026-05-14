import type { Product } from "@/types/product";

interface Props {
  product: Product;
  index: number;
}

export default function DataCard({ product, index }: Props) {
  const code = `F-00${index + 1}`;
  return (
    <article className="overflow-hidden border border-[#0F172A]/20 bg-white">
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-[#0F172A]/20 bg-[#F8FAFC] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <span className="bg-[#0D9488] px-1.5 py-[2px] text-white">{code}</span>
          <span className="text-[#0F172A]">{product.category} · Class</span>
        </div>
        <span className="text-[#94A3B8]">REV 03</span>
      </div>

      {/* Schematic preview */}
      <div className="relative aspect-[5/3] bg-gradient-to-br from-[#F8FAFC] to-white">
        <svg viewBox="0 0 320 192" className="absolute inset-0 h-full w-full" aria-hidden>
          {/* grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 28}
              y1={0}
              x2={i * 28}
              y2={192}
              stroke="#0F172A"
              strokeOpacity="0.04"
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={i * 28}
              x2={320}
              y2={i * 28}
              stroke="#0F172A"
              strokeOpacity="0.04"
            />
          ))}
          {/* schematic */}
          <line x1="60" y1="100" x2="260" y2="100" stroke="#0D9488" strokeWidth="1" />
          <line x1="160" y1="40" x2="160" y2="160" stroke="#0D9488" strokeWidth="1" />
          <circle cx="60" cy="100" r="8" fill="#0F172A" />
          <circle cx="160" cy="40" r="10" fill="#0D9488" />
          <circle cx="160" cy="160" r="6" fill="#5EEAD4" stroke="#0F172A" strokeWidth="1" />
          <circle cx="260" cy="100" r="8" fill="#0F172A" />
          <text
            x="160"
            y="100"
            textAnchor="middle"
            fontFamily="ui-monospace, Menlo, monospace"
            fontSize="9"
            fontWeight="600"
            fill="#0F172A"
            letterSpacing="2"
          >
            {code}
          </text>
        </svg>
      </div>

      {/* Body */}
      <div className="border-t border-[#0F172A]/20 px-4 py-5">
        <h3 className="text-[18px] font-semibold tracking-tight text-[#0F172A]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
          {product.shortPositioning}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-[#E2E8F0] pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
          <div>
            <dt className="text-[#94A3B8]">Format</dt>
            <dd className="mt-0.5 text-[11px] text-[#0F172A]">
              {product.servingFormat}
            </dd>
          </div>
          <div>
            <dt className="text-[#94A3B8]">Listed</dt>
            <dd className="mt-0.5 text-[11px] text-[#0F172A]">{product.price}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[#94A3B8]">Mechanism</dt>
            <dd className="mt-0.5 text-[11px] normal-case tracking-normal text-[#0F172A]">
              {product.coreMechanisms.slice(0, 3).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
          <a
            href={`/option4/products/${product.slug}`}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F172A] underline decoration-[#0D9488] decoration-2 underline-offset-[5px]"
          >
            Open Data Sheet ↗
          </a>
          <button className="bg-[#0F172A] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]">
            Add to Order
          </button>
        </div>
      </div>
    </article>
  );
}
