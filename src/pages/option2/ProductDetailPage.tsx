import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Activity, FileText } from "lucide-react";
import { getProductBySlug } from "@/data/products";

export default function Option2ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
        <p className="font-serif text-[#0E1E36]">ไม่พบผลิตภัณฑ์</p>
        <Link to="/option2/products" className="mt-4 inline-block text-[#1E5A6B] underline">
          ← กลับไปที่ Formulary
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero — clinical brief style */}
      <section className="border-b border-slate-200 bg-[#FBF7EF]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
          <Link
            to="/option2/products"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1E5A6B]"
          >
            <ArrowLeft size={14} />
            Formulary
          </Link>

          <div className="mt-6 grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
                Clinical Brief · {product.category} Pathway
              </div>
              <h1 className="mt-3 font-serif text-[40px] leading-[1.1] text-[#0E1E36] md:text-[56px]">
                {product.name}
              </h1>
              <p className="mt-4 max-w-[60ch] text-[14px] leading-[1.85] text-slate-600">
                {product.longPositioning}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {product.coreMechanisms.map((m) => (
                  <span
                    key={m}
                    className="rounded-sm border border-[#1E5A6B]/40 bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#1E5A6B]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-slate-200 bg-white p-7">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  <FileText size={14} className="text-[#1E5A6B]" />
                  Product Sheet
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  REV 03
                </span>
              </div>
              <dl className="mt-5 space-y-3 text-[12px]">
                {[
                  ["Format", product.servingFormat],
                  ["Claim Class", product.claimStyle],
                  ["List Price", product.price ?? "—"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[120px_1fr] gap-3 border-b border-dashed border-slate-200 pb-2"
                  >
                    <dt className="uppercase tracking-[0.14em] text-slate-400">
                      {k}
                    </dt>
                    <dd className="text-slate-700">{v}</dd>
                  </div>
                ))}
              </dl>
              <button className="mt-6 w-full rounded-sm bg-[#0E1E36] py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white">
                Order Through Pharmacist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Who is this for */}
      {product.whoIsThisFor && (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
            <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
                  Indications · Who is this for
                </div>
                <h2 className="mt-3 font-serif text-[28px] text-[#0E1E36] md:text-[36px]">
                  ใครควรพิจารณาสูตรนี้
                </h2>
              </div>
              <ul className="space-y-3">
                {product.whoIsThisFor.map((line, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[40px_1fr] items-start gap-3 border-b border-slate-200 pb-4 text-[14px] text-slate-700"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E5A6B]">
                      0{i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Ingredient table */}
      <section className="border-b border-slate-200 bg-[#F4F6FA]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
            Ingredient Architecture
          </div>
          <h2 className="mt-3 font-serif text-[28px] text-[#0E1E36] md:text-[36px]">
            Per-ingredient evidence sheet
          </h2>

          <div className="mt-8 overflow-hidden rounded-sm border border-slate-200 bg-white">
            <div className="hidden grid-cols-[1.6fr_1.6fr_0.8fr_0.9fr_1fr] gap-3 bg-[#0E1E36] px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-white md:grid">
              <div>Ingredient</div>
              <div>Mechanism</div>
              <div>Evidence</div>
              <div>Dose Policy</div>
              <div>Role</div>
            </div>
            <ul>
              {product.ingredientTable.map((row, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-2 border-t border-slate-200 px-5 py-4 text-[12px] text-slate-700 first:border-t-0 md:grid-cols-[1.6fr_1.6fr_0.8fr_0.9fr_1fr] md:gap-3"
                >
                  <div className="font-serif text-[14px] text-[#0E1E36]">
                    {row.name}
                  </div>
                  <div className="text-slate-600">{row.mechanism}</div>
                  <div>
                    <span className="rounded-sm border border-[#1E5A6B]/30 bg-[#FBF7EF] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1E5A6B]">
                      {row.evidence}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-600">
                    {row.dosePolicy}
                  </div>
                  <div className="text-slate-600">{row.perceptionRole}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dose Integrity Statement */}
      <section className="bg-[#0E1E36] text-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            <ShieldCheck size={40} className="text-[#7BC0CE]" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#7BC0CE]">
                Dose Integrity Statement
              </div>
              <p className="mt-3 max-w-[68ch] font-serif text-[20px] leading-[1.5] md:text-[26px]">
                {product.doseIntegrity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {product.faq && (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
              Clinical FAQ
            </div>
            <h2 className="mt-3 font-serif text-[28px] text-[#0E1E36] md:text-[36px]">
              คำถามที่ทีม Dr.Q ตอบบ่อย
            </h2>
            <div className="mt-8 space-y-px">
              {product.faq.map(({ q, a }, i) => (
                <details
                  key={i}
                  className="group border-b border-slate-200 py-5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-[16px] text-[#0E1E36]">
                    <span>
                      <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E5A6B]">
                        Q{i + 1}
                      </span>
                      {q}
                    </span>
                    <span className="text-[#1E5A6B] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[80ch] text-[13px] leading-relaxed text-slate-600">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing */}
      <section className="bg-[#FBF7EF]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-14 text-center">
          <Activity className="mx-auto text-[#1E5A6B]" size={28} />
          <h2 className="mt-4 font-serif text-[28px] text-[#0E1E36] md:text-[36px]">
            พร้อมพิจารณาสูตรนี้?
          </h2>
          <button className="mt-6 rounded-sm bg-[#0E1E36] px-7 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white">
            Order Through Pharmacist
          </button>
        </div>
      </section>
    </div>
  );
}
