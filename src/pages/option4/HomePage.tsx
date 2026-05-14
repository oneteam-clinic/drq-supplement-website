import { Link } from "react-router-dom";
import {
  ArrowRight,
  Plus,
  Microscope,
  ShieldCheck,
  ClipboardCheck,
  FlaskConical,
} from "lucide-react";
import SectionHead from "@/components/option4/SectionHead";
import DataCard from "@/components/option4/DataCard";
import SpecTable from "@/components/option4/SpecTable";
import { products } from "@/data/products";

export default function Option4HomePage() {
  return (
    <div className="bg-white text-[#0F172A]">
      {/* HERO — pharma data sheet style */}
      <section className="relative overflow-hidden border-b border-[#0F172A]/15 bg-white">
        {/* grid backdrop */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-6 py-16 md:py-24">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#64748B]">
            <span>Document · DR-Q/2024 · Brand Brief</span>
            <span>Issued 2024-Q2 · Rev 03</span>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#0D9488]">
                <span className="inline-block h-px w-8 bg-[#0D9488]" />
                Pharma-grade Supplement System
              </div>
              <h1 className="mt-6 text-[44px] font-semibold leading-[1.05] tracking-tight text-[#0F172A] md:text-[72px]">
                Precision supplement,
                <br />
                <span className="text-[#0D9488]">designed by data.</span>
              </h1>
              <p className="mt-7 max-w-[60ch] text-[15px] leading-relaxed text-[#475569] md:text-[16px]">
                Dr.Q พัฒนาผลิตภัณฑ์เป็นระบบ — เริ่มจาก mechanism diagram, ผ่าน
                ingredient audit, ตรวจระดับ dose ตามเกณฑ์ effective-dose
                และผลิตในมาตรฐานเดียวกับโรงงานเภสัช
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/option4/products"
                  className="inline-flex items-center gap-2 bg-[#0F172A] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]"
                >
                  Open Data Sheet
                  <ArrowRight size={14} />
                </Link>
                <button className="inline-flex items-center gap-2 border border-[#0F172A]/20 bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#0D9488]">
                  Download Spec PDF ↓
                </button>
              </div>

              {/* compliance badges */}
              <div className="mt-10 grid grid-cols-3 gap-2 border-t border-[#0F172A]/10 pt-6 sm:grid-cols-5">
                {[
                  ["GMP", "Manufacturing"],
                  ["ISO 22000", "Food Safety"],
                  ["HALAL", "Certified"],
                  ["NSF", "Tested"],
                  ["DRcaps", "Delivery"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
                  >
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

            {/* Spec card */}
            <aside className="border border-[#0F172A]/20 bg-white">
              <div className="flex items-center justify-between border-b border-[#0F172A]/20 bg-[#0F172A] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                <span className="flex items-center gap-2">
                  <Plus size={12} />
                  Brand Spec Sheet
                </span>
                <span className="text-[#5EEAD4]">v.03</span>
              </div>
              <div className="p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#94A3B8]">
                  Subject
                </div>
                <div className="mt-1 text-[20px] font-semibold leading-tight text-[#0F172A]">
                  Dr.Q Supplement Architecture
                </div>

                <dl className="mt-5 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                  {[
                    ["Active Formulary", "03 specimens"],
                    ["Doctrine Pillars", "06"],
                    ["Mechanism Layers", "14"],
                    ["Dose Policy", "Effective / Clinical / Co-factor"],
                    ["Claim Class", "Supplement · Cosmetic"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[110px_1fr] gap-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                    >
                      <dt className="text-[#94A3B8]">{k}</dt>
                      <dd className="text-[#0F172A]">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex items-center justify-between bg-[#F8FAFC] px-3 py-2.5">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#94A3B8]">
                      Authorised
                    </div>
                    <div className="text-[12px] font-medium text-[#0F172A]">
                      Dr.Q Formulation Studio
                    </div>
                  </div>
                  <div className="border border-[#0D9488] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#0D9488]">
                    Verified
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* §02 Doctrine — pharma technical procedure feel */}
      <section className="border-b border-[#0F172A]/15 bg-[#F8FAFC]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <SectionHead num="02" label="Brand Doctrine" subLabel="6 Core Principles" />

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight text-[#0F172A] md:text-[44px]">
                Six rules,
                <br />
                <span className="text-[#0D9488]">applied to every formula.</span>
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14px] leading-relaxed text-[#475569]">
                ทุกสูตรต้องผ่านเกณฑ์เหล่านี้ก่อนถูกอนุมัติ — ไม่มีสูตรที่ "เกือบผ่าน"
                ปล่อยออกจากสตูดิโอ
              </p>
            </div>
            <ol className="grid grid-cols-1 gap-px overflow-hidden border border-[#0F172A]/15 bg-[#0F172A]/15 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["01", "Scientific Premium Zone", "ระหว่าง mass-market กับ pharma — เข้าถึงได้ ไม่ลดทอน"],
                ["02", "Precision over Quantity", "เราไม่แข่งจำนวนสาร เราแข่งความแม่นยำของกลไก"],
                ["03", "Every Ingredient Earns", "ทุกสารต้องตอบ 4 คำถาม: กลไก / dose / evidence / role"],
                ["04", "Evidence before Marketing", "เริ่มจาก mechanism diagram ก่อน — แล้วค่อยออกแบบฉลาก"],
                ["05", "No Mega · No Under", "ไม่ใส่เกินเพื่อโชว์ ไม่ใส่น้อยเพื่อตัดต้นทุน"],
                ["06", "Formulation as a System", "ผลิตภัณฑ์ออกแบบให้เสริมกัน ไม่ใช่ลำดับ SKU"],
              ].map(([n, t, b]) => (
                <li
                  key={n}
                  className="flex flex-col bg-white p-5 transition hover:bg-[#F8FAFC]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                    Principle · {n}
                  </span>
                  <div className="mt-3 text-[16px] font-semibold leading-tight text-[#0F172A]">
                    {t}
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-[#475569]">
                    {b}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* §03 Catalogue — DataCards */}
      <section className="border-b border-[#0F172A]/15 bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <SectionHead num="03" label="Active Formulary" subLabel="03 specimens · 2024" />

          <div className="mt-8 flex items-end justify-between">
            <h2 className="max-w-[24ch] text-[32px] font-semibold leading-[1.05] tracking-tight text-[#0F172A] md:text-[44px]">
              Three specimens.
              <br />
              <span className="text-[#0D9488]">All audited.</span>
            </h2>
            <Link
              to="/option4/products"
              className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#0F172A] underline decoration-[#0D9488] decoration-2 underline-offset-[6px] md:inline-flex"
            >
              Open Catalogue ↗
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.map((p, i) => (
              <DataCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* §04 Methodology — lab procedure 4-step */}
      <section className="border-b border-[#0F172A]/15 bg-[#0F172A] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
            <span className="bg-[#0D9488] px-1.5 py-[2px] text-white">§04</span>
            <span>Formulation Methodology</span>
            <span className="text-white/30">/</span>
            <span className="text-[#5EEAD4]">4-step procedure</span>
          </div>

          <h2 className="mt-8 max-w-[24ch] text-[32px] font-semibold leading-[1.1] tracking-tight md:text-[48px]">
            How every Dr.Q formula
            <br />
            <span className="text-[#5EEAD4]">gets approved.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              {
                k: "01",
                t: "Mechanism Review",
                d: "เลือก pathway ที่ต้องการ effect — เขียน diagram",
                Icon: Microscope,
              },
              {
                k: "02",
                t: "Ingredient Audit",
                d: "list candidate ingredients → ตัดที่หลักฐานต่ำกว่า moderate",
                Icon: ClipboardCheck,
              },
              {
                k: "03",
                t: "Dose Calibration",
                d: "ปรับ dose ทุกตัวให้อยู่ใน effective-dose floor",
                Icon: FlaskConical,
              },
              {
                k: "04",
                t: "Final Approval",
                d: "ตรวจซ้ำ + คำกล่าวอ้าง + safety profile ก่อนผลิต",
                Icon: ShieldCheck,
              },
            ].map(({ k, t, d, Icon }) => (
              <div
                key={k}
                className="border border-white/15 bg-white/[0.03] p-5"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span className="text-[#5EEAD4]">Step · {k}</span>
                  <Icon size={14} className="text-[#5EEAD4]" />
                </div>
                <div className="mt-4 text-[16px] font-semibold leading-tight">
                  {t}
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-300">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §05 Sample data sheet preview */}
      <section className="border-b border-[#0F172A]/15 bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <SectionHead num="05" label="Sample Data Sheet" subLabel="F-001 · Hair Vitamin · Top 5 ingredients" />

          <div className="mt-10">
            <SpecTable product={products[0]} compact />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-[13px] text-[#475569]">
              ทุกผลิตภัณฑ์มี data sheet เต็มรูปแบบ — ระบุ mechanism, evidence,
              dose policy, role
            </p>
            <Link
              to="/option4/products/hair-vitamin"
              className="inline-flex items-center gap-2 bg-[#0F172A] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]"
            >
              Open Full Sheet
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* §06 Comparison */}
      <section className="border-b border-[#0F172A]/15 bg-[#F8FAFC]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <SectionHead num="06" label="Benchmark" subLabel="Dr.Q vs typical premium brand" />

          <div className="mt-10 overflow-hidden border border-[#0F172A]/20 bg-white">
            <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-px bg-[#0F172A]/15 font-mono text-[10px] uppercase tracking-[0.22em]">
              <div className="bg-[#0F172A] px-4 py-3 text-white">Criteria</div>
              <div className="bg-[#0F172A] px-4 py-3 text-[#5EEAD4]">Dr.Q</div>
              <div className="bg-[#0F172A] px-4 py-3 text-white/60">
                Typical premium brand
              </div>
            </div>
            {[
              ["Ingredient count", "8–10 (audited)", "20–30 (label-stuffed)"],
              ["Dose policy", "Effective / Clinical floor", "Mostly RDA-level"],
              ["Evidence transparency", "Per-ingredient grade", "Marketing claims"],
              ["Mechanism focus", "Diagram-first", "Trend-first"],
              ["Pricing logic", "Architecture cost", "Marketing markup"],
            ].map(([k, a, b]) => (
              <div
                key={k}
                className="grid grid-cols-[1.5fr_1fr_1fr] gap-px bg-[#E2E8F0] text-[13px]"
              >
                <div className="bg-white px-4 py-3 font-medium text-[#0F172A]">
                  {k}
                </div>
                <div className="bg-[#F0FDFA] px-4 py-3 text-[#0F172A]">{a}</div>
                <div className="bg-white px-4 py-3 text-[#64748B]">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <div className="border border-[#0F172A]/15 bg-[#F8FAFC] p-10 md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                  <span className="inline-block h-px w-8 bg-[#0D9488]" />
                  Open the Data
                </div>
                <h2 className="mt-4 max-w-[20ch] text-[32px] font-semibold leading-[1.1] tracking-tight text-[#0F172A] md:text-[48px]">
                  อ่าน data sheet
                  <br />
                  <span className="text-[#0D9488]">ก่อนเลือกขวด</span>
                </h2>
                <p className="mt-4 max-w-[55ch] text-[14px] text-[#475569]">
                  ทุกสาร ทุก dose ทุก mechanism — บน Dr.Q เปิดให้ดูตรง ๆ
                  ในรูปแบบ data sheet
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <Link
                  to="/option4/products"
                  className="inline-flex items-center gap-2 bg-[#0F172A] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-[#0D9488]"
                >
                  Open Catalogue
                  <ArrowRight size={14} />
                </Link>
                <button className="inline-flex items-center gap-2 border border-[#0F172A]/20 bg-white px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0F172A] transition hover:border-[#0D9488]">
                  Request Spec PDF ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
