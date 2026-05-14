import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Microscope,
  ClipboardCheck,
  FileText,
  CheckCircle2,
} from "lucide-react";
import ClinicalNote from "@/components/option2/ClinicalNote";
import PrescriptionCard from "@/components/option2/PrescriptionCard";
import { products } from "@/data/products";

export default function Option2HomePage() {
  return (
    <div className="bg-white">
      {/* HERO — split clinical report */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
              <span className="inline-block h-px w-8 bg-[#1E5A6B]" />
              Doctor-Led · Clinical Formulation
            </div>
            <h1 className="mt-6 font-serif text-[40px] leading-[1.1] text-[#0E1E36] md:text-[58px]">
              Formulation,
              <br />
              authored by{" "}
              <span className="italic text-[#1E5A6B]">evidence.</span>
            </h1>
            <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.85] text-slate-600">
              Dr.Q พัฒนาอาหารเสริมและเซรั่มบนหลักการเดียวกับเอกสารคลินิก —
              ทุกสารต้องผ่าน mechanism review, dose policy
              และระดับหลักฐาน ก่อนถูกบรรจุลงสูตร
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/option2/products"
                className="inline-flex items-center gap-2 rounded-sm bg-[#0E1E36] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#1B3458]"
              >
                Open Formulary
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/option2/products/hair-vitamin"
                className="inline-flex items-center gap-2 rounded-sm border border-[#0E1E36] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#0E1E36] transition hover:bg-[#0E1E36]/[0.04]"
              >
                Read Case Study
              </Link>
            </div>

            <ul className="mt-10 grid gap-4 border-t border-slate-200 pt-8 text-[13px] sm:grid-cols-3">
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 size={16} className="mt-0.5 text-[#1E5A6B]" />
                Effective-dose policy
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 size={16} className="mt-0.5 text-[#1E5A6B]" />
                Mechanism-first design
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 size={16} className="mt-0.5 text-[#1E5A6B]" />
                Doctor-reviewed labels
              </li>
            </ul>
          </div>

          {/* Right side: Clinical report card */}
          <div className="relative">
            <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-sm border border-[#1E5A6B]/30 md:block" />
            <div className="relative overflow-hidden rounded-sm border border-slate-200 bg-[#FBF7EF]">
              <div className="border-b border-slate-200 bg-white px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-[#1E5A6B]" />
                    <span className="text-[10px] uppercase tracking-[0.22em] text-slate-600">
                      Clinical Brief · DR-Q/2024
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">
                    REV 03
                  </span>
                </div>
              </div>

              <div className="px-6 py-7">
                <div className="font-serif text-[11px] uppercase tracking-[0.2em] text-[#1E5A6B]">
                  Subject
                </div>
                <div className="mt-1 font-serif text-[20px] text-[#0E1E36]">
                  Hair Vitamin · Mechanism Architecture
                </div>

                <dl className="mt-6 space-y-4 border-y border-dashed border-slate-300 py-5 text-[12px]">
                  {[
                    [
                      "Primary Mechanism",
                      "DHT Control · Follicle Protection · Keratin Support",
                    ],
                    [
                      "Dose Class",
                      "Effective-dose / Clinical-dose (per Albion source)",
                    ],
                    ["Evidence Level", "Moderate to Strong (10/10 ingredients)"],
                    ["Claim Class", "Dietary Supplement · Non-pharma"],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[140px_1fr] gap-3">
                      <dt className="uppercase tracking-[0.14em] text-slate-400">
                        {k}
                      </dt>
                      <dd className="text-slate-700">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      Authorised by
                    </div>
                    <div className="font-serif italic text-[#1E5A6B]">
                      ~ Dr.Q Clinical Lead
                    </div>
                  </div>
                  <div className="rounded-full border border-[#1E5A6B] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#1E5A6B]">
                    Verified
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor's Formulation Note */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="grid items-stretch gap-10 md:grid-cols-[1fr_1.05fr]">
            <ClinicalNote
              title="หลักการของเรา: ใส่เท่าที่กลไกต้องการ — ไม่ใส่เพื่อให้ฉลากดูยาว"
              body="ผมและทีมพัฒนาทุกสูตรของ Dr.Q ด้วยคำถามเดิมเสมอ — สารตัวนี้ทำงานอะไรในร่างกาย ระดับ dose ที่งานวิจัยใช้คือเท่าไหร่ และมันสมเหตุสมผลที่จะอยู่คู่กับสารตัวอื่นในสูตรนี้หรือไม่ Dose Integrity คือสัญญาที่เราให้กับผู้บริโภค: ไม่ใส่เกินเพื่อโชว์ตัวเลข ไม่ใส่ขาดเพื่อตัดต้นทุน"
              signature="Dr.Q Clinical Lead"
              role="Formulation Author"
              noteRef="DR-Q · NOTE 01/24"
            />

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  k: "01",
                  t: "Mechanism Review",
                  d: "ทุกสารต้องอธิบายกลไกที่ชัดเจนต่อผู้ป่วยทั่วไปได้",
                  Icon: Microscope,
                },
                {
                  k: "02",
                  t: "Evidence Audit",
                  d: "ระดับหลักฐานต้องอย่างน้อย Moderate ในงานที่เกี่ยวข้อง",
                  Icon: ClipboardCheck,
                },
                {
                  k: "03",
                  t: "Dose Integrity",
                  d: "ต้องอยู่ใน Effective-dose / Clinical-dose ที่งานใช้จริง",
                  Icon: ShieldCheck,
                },
                {
                  k: "04",
                  t: "Mechanism Fit",
                  d: "ไม่ใส่ซ้ำซ้อนกัน ไม่ทับ pathway โดยไม่จำเป็น",
                  Icon: Activity,
                },
              ].map(({ k, t, d, Icon }) => (
                <div
                  key={k}
                  className="flex flex-col rounded-sm border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    <span>Step · {k}</span>
                    <Icon size={14} className="text-[#1E5A6B]" />
                  </div>
                  <div className="mt-3 font-serif text-[18px] text-[#0E1E36]">
                    {t}
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-600">
                    {d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dose Integrity Pledge */}
      <section className="bg-[#0E1E36] text-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16 md:py-20">
          <div className="grid items-end gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#7BC0CE]">
                The Pledge
              </div>
              <h2 className="mt-3 font-serif text-[34px] leading-tight md:text-[44px]">
                Dose Integrity Pledge
              </h2>
              <p className="mt-4 max-w-[60ch] text-[14px] leading-[1.85] text-slate-300">
                สูตรของ Dr.Q ทุกตัวจะถูกตรวจซ้ำในขั้น final formulation —
                ถ้าสารตัวใดไม่ผ่าน effective-dose floor มันจะถูกถอดออกจากสูตร
                ไม่ใช่ถูกใส่ในระดับโชว์ฉลาก
              </p>
            </div>

            <div className="rounded-sm border border-white/15 bg-white/5 p-7">
              <div className="grid grid-cols-3 gap-6 text-center">
                {[
                  ["100%", "Effective-dose"],
                  ["0%", "Underdose"],
                  ["0%", "Megadose"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-serif text-[36px] text-white">{n}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#7BC0CE]">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-white/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-slate-400">
                ลายเซ็นทางคลินิก · Verified by Dr.Q Formulation Studio
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulary — products */}
      <section className="border-b border-slate-200 bg-[#F4F6FA]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="flex items-end justify-between gap-8 border-b border-slate-300 pb-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
                Active Formulary · 03 Items
              </div>
              <h2 className="mt-3 font-serif text-[32px] text-[#0E1E36] md:text-[40px]">
                Each formulation, signed off.
              </h2>
            </div>
            <Link
              to="/option2/products"
              className="hidden items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-[#0E1E36] underline decoration-[#1E5A6B] decoration-2 underline-offset-[6px] md:inline-flex"
            >
              Full Formulary →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((p, i) => (
              <PrescriptionCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Rationale strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
                Clinical Rationale
              </div>
              <h2 className="mt-3 font-serif text-[32px] leading-tight text-[#0E1E36] md:text-[40px]">
                Why fewer ingredients,
                <br />
                better designed.
              </h2>
              <p className="mt-5 text-[14px] leading-[1.85] text-slate-600">
                สูตรที่มีสารน้อย แต่ทุกตัวอยู่ใน effective-dose
                ทำให้คาดเดาผลลัพธ์ได้ดีกว่าและปลอดภัยกว่าสูตรที่ใส่สาร 30 ตัว
                ในระดับฉลาก
              </p>
            </div>

            <div className="space-y-px">
              {[
                {
                  k: "Q1",
                  q: "ทำไม Dr.Q ไม่ใส่สารให้เยอะที่สุดแบบแบรนด์อื่น?",
                  a: "สารที่ pathway ทับกัน หรืออยู่ในระดับ underdose ไม่เพิ่มประสิทธิภาพ — เพิ่มแค่ราคา และเพิ่มความเสี่ยงด้าน drug-supplement interaction",
                },
                {
                  k: "Q2",
                  q: "ทำไม dose ของ Dr.Q ไม่ตรงกับ RDA?",
                  a: "RDA คือ ‘ป้องกันการขาด’ ไม่ใช่ ‘effective dose ในการกระตุ้นกลไกชีวภาพ’ — สูตร Dr.Q จึง reference ช่วงในการศึกษาคลินิกที่จริง",
                },
                {
                  k: "Q3",
                  q: "ทำไมต้องระบุระดับหลักฐานที่ฉลาก?",
                  a: "ความโปร่งใสคือ baseline — ผู้บริโภคควรรู้ว่า ingredient ที่ระบุมี evidence ระดับใด ไม่ใช่ดูแค่ชื่อ",
                },
              ].map(({ k, q, a }) => (
                <div
                  key={k}
                  className="grid grid-cols-[60px_1fr] gap-4 border-b border-slate-200 py-5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E5A6B]">
                    {k}
                  </div>
                  <div>
                    <div className="font-serif text-[16px] text-[#0E1E36]">
                      {q}
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                      {a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#FBF7EF]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
            <span className="inline-block h-px w-8 bg-[#1E5A6B]" />
            Designed by Evidence
            <span className="inline-block h-px w-8 bg-[#1E5A6B]" />
          </div>
          <h2 className="mx-auto mt-6 max-w-[24ch] font-serif text-[36px] leading-[1.15] text-[#0E1E36] md:text-[52px]">
            Read the brief before
            <br />
            you choose the bottle.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/option2/products"
              className="rounded-sm bg-[#0E1E36] px-7 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white"
            >
              Open Formulary
            </Link>
            <Link
              to="/option2/products/hair-vitamin"
              className="rounded-sm border border-[#0E1E36] px-7 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[#0E1E36]"
            >
              Read Case Study
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
