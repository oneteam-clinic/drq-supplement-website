import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Plus, ShieldCheck } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import SpecTable from "@/components/option4/SpecTable";
import SectionHead from "@/components/option4/SectionHead";

export default function Option4ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-[1320px] px-6 py-24">
        <p className="text-[#0F172A]">ไม่พบ data sheet</p>
        <Link
          to="/option4/products"
          className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0D9488] underline underline-offset-[6px]"
        >
          ← กลับไปยัง Catalogue
        </Link>
      </div>
    );
  }

  const code = `F-00${product.slug === "hair-vitamin" ? 1 : product.slug === "probiotic" ? 2 : 3}`;

  return (
    <div className="bg-white text-[#0F172A]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#0F172A]/15">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-6 py-12">
          <Link
            to="/option4/products"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#64748B]"
          >
            <ArrowLeft size={14} />
            Catalogue
          </Link>

          <div className="mt-8 grid gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                <span className="bg-[#0D9488] px-1.5 py-[2px] text-white">{code}</span>
                <span>{product.category} · Pathway</span>
              </div>
              <h1 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-tight text-[#0F172A] md:text-[64px]">
                {product.name}
              </h1>
              <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-[#475569]">
                {product.longPositioning}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {product.coreMechanisms.map((m) => (
                  <span
                    key={m}
                    className="border border-[#0F172A]/20 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F172A]"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2 border-t border-[#0F172A]/10 pt-5">
                {[
                  ["GMP", "Manufacturing"],
                  ["ISO 22000", "Food Safety"],
                  ["HALAL", "Certified"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#F8FAFC] px-3 py-2">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                      {k}
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#94A3B8]">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — order panel + schematic */}
            <aside className="border border-[#0F172A]/20 bg-white">
              <div className="flex items-center justify-between border-b border-[#0F172A]/20 bg-[#0F172A] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                <span className="flex items-center gap-2">
                  <Plus size={12} />
                  Specimen Sheet · {code}
                </span>
                <span className="text-[#5EEAD4]">Rev 03</span>
              </div>

              {/* schematic */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#F8FAFC] to-white">
                <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full" aria-hidden>
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line key={`v${i}`} x1={i * 32} y1={0} x2={i * 32} y2={240} stroke="#0F172A" strokeOpacity="0.05" />
                  ))}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <line key={`h${i}`} x1={0} y1={i * 32} x2={320} y2={i * 32} stroke="#0F172A" strokeOpacity="0.05" />
                  ))}
                  <line x1="80" y1="120" x2="240" y2="120" stroke="#0D9488" strokeWidth="1.2" />
                  <line x1="160" y1="50" x2="160" y2="190" stroke="#0D9488" strokeWidth="1.2" />
                  <circle cx="80" cy="120" r="10" fill="#0F172A" />
                  <circle cx="160" cy="50" r="14" fill="#0D9488" />
                  <circle cx="160" cy="120" r="20" fill="white" stroke="#0F172A" strokeWidth="1.5" />
                  <circle cx="160" cy="190" r="8" fill="#5EEAD4" stroke="#0F172A" strokeWidth="1" />
                  <circle cx="240" cy="120" r="10" fill="#0F172A" />
                  <text x="160" y="124" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="11" fontWeight="700" fill="#0F172A" letterSpacing="2">{code}</text>
                </svg>
              </div>

              <div className="border-t border-[#E2E8F0] p-5">
                <dl className="divide-y divide-[#E2E8F0]">
                  {[
                    ["Format", product.servingFormat],
                    ["Listed", product.price ?? "—"],
                    ["Claim Class", product.claimStyle],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[110px_1fr] gap-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                    >
                      <dt className="text-[#94A3B8]">{k}</dt>
                      <dd className="text-[11px] normal-case tracking-normal text-[#0F172A]">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button className="mt-5 flex w-full items-center justify-center gap-2 bg-[#0F172A] py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]">
                  Order via Pharmacist
                  <ArrowRight size={13} />
                </button>
                <button className="mt-2 flex w-full items-center justify-center gap-2 border border-[#0F172A]/20 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#0D9488]">
                  Download Spec PDF ↓
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* §02 Indications */}
      {product.whoIsThisFor && (
        <section className="border-b border-[#0F172A]/15 bg-[#F8FAFC]">
          <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
            <SectionHead num="02" label="Indications" subLabel="Who this is for" />
            <ul className="mt-10 grid gap-px overflow-hidden border border-[#0F172A]/15 bg-[#0F172A]/15 md:grid-cols-3">
              {product.whoIsThisFor.map((line, i) => (
                <li key={i} className="bg-white p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                    Indication · {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#0F172A]">
                    {line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* §03 Spec Table */}
      <section className="border-b border-[#0F172A]/15 bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <SectionHead num="03" label="Ingredient Data Sheet" subLabel="Per-ingredient audit" />
          <div className="mt-10">
            <SpecTable product={product} />
          </div>
        </div>
      </section>

      {/* §04 Dose Integrity */}
      <section className="border-b border-[#0F172A]/15 bg-[#0F172A] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            <ShieldCheck size={48} className="text-[#5EEAD4]" />
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span className="bg-[#0D9488] px-1.5 py-[2px] text-white">§04</span>
                <span>Dose Integrity Statement</span>
              </div>
              <p className="mt-5 max-w-[68ch] text-[20px] leading-[1.5] md:text-[26px]">
                {product.doseIntegrity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §05 FAQ */}
      {product.faq && (
        <section className="border-b border-[#0F172A]/15 bg-white">
          <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
            <SectionHead num="05" label="Technical FAQ" subLabel="Per-specimen notes" />

            <div className="mt-10 space-y-px overflow-hidden border border-[#0F172A]/15 bg-[#0F172A]/15">
              {product.faq.map(({ q, a }, i) => (
                <details
                  key={i}
                  className="group bg-white p-5 open:bg-[#F8FAFC]"
                >
                  <summary className="grid cursor-pointer grid-cols-[40px_1fr_auto] gap-4 text-[15px] font-medium text-[#0F172A]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                      Q{String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{q}</span>
                    <span className="font-mono text-[18px] text-[#0D9488] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="ml-[56px] mt-3 max-w-[80ch] text-[13px] leading-relaxed text-[#475569]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <div className="border border-[#0F172A]/15 bg-[#F8FAFC] p-10 text-center md:p-14">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
              <span className="inline-block h-px w-8 bg-[#0D9488]" />
              End of Specimen Sheet
              <span className="inline-block h-px w-8 bg-[#0D9488]" />
            </div>
            <h2 className="mx-auto mt-5 max-w-[24ch] text-[28px] font-semibold leading-tight tracking-tight text-[#0F172A] md:text-[42px]">
              พร้อมสั่งซื้อ {product.name} แล้ว?
            </h2>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button className="inline-flex items-center gap-2 bg-[#0F172A] px-7 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]">
                Order via Pharmacist · {product.price}
                <ArrowRight size={13} />
              </button>
              <Link
                to="/option4/products"
                className="inline-flex items-center gap-2 border border-[#0F172A]/20 bg-white px-7 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0F172A]"
              >
                Other Specimens
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
