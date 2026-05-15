import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/option7/SectionHeading";
import ConcernGrid from "@/components/option7/ConcernGrid";
import IngredientPhilosophy from "@/components/option7/IngredientPhilosophy";
import EvidencePyramid from "@/components/option7/EvidencePyramid";
import ProductCard from "@/components/option7/ProductCard";
import TrustPrinciples from "@/components/option7/TrustPrinciples";
import InAndOutSystem from "@/components/option7/InAndOutSystem";
import BottlePackshot from "@/components/option7/BottlePackshot";
import {
  getOption7Products,
  option7Disclaimer,
} from "@/data/option7-overrides";

export default function Option7HomePage() {
  const products = getOption7Products();

  return (
    <div className="bg-white text-[#0C1B33]">
      {/* §A — HERO CAMPAIGN BANNER */}
      <section className="relative overflow-hidden border-b border-[#E5EAF0] bg-white">
        {/* Soft blue glow only */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-gradient-to-br from-[#4A78A8]/10 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#7DC8E8]/8 to-transparent blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-20 md:py-16 lg:gap-24 lg:py-20 xl:px-10">
          {/* Left — headline (bigger scale) */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAF0] bg-white px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.06em]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E53935]" />
              <span className="text-[#0C1B33]">Research-backed Formulations</span>
            </div>

            <h1 className="mt-7 text-[44px] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#0C1B33] sm:text-[60px] md:text-[72px] lg:text-[84px]">
              วิตามิน เซรั่ม
              <br />
              โพรไบโอติก
              <br />
              <span className="text-[#4A78A8]">ออกแบบเป็นระบบเดียว</span>
            </h1>

            <p className="mt-8 max-w-[52ch] text-[16.5px] font-medium leading-[1.7] text-[#4A5567] md:text-[18px]">
              Dr.Q<span className="text-[#E53935]">+</span>{" "}
              ดูแลเส้นผมแบบ In-and-Out Hair Care System ผ่าน 3 แกน:{" "}
              <strong className="font-bold text-[#0C1B33]">ภายใน</strong> ·{" "}
              <strong className="font-bold text-[#0C1B33]">ภายนอก</strong> ·{" "}
              <strong className="font-bold text-[#0C1B33]">สมดุลลำไส้</strong>
            </p>

            <p className="mt-4 max-w-[52ch] text-[14.5px] font-medium leading-[1.7] text-[#4A5567]">
              ออกแบบจากกลไกจริง สารสำคัญที่มีเหตุผล และ safe-dose policy
              สำหรับการดูแลต่อเนื่อง
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/option7/products"
                className="inline-flex items-center gap-2 rounded-md bg-[#0C1B33] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(12,27,51,0.08),0_4px_12px_rgba(12,27,51,0.10)] transition hover:bg-[#1B2F50]"
              >
                ดูผลิตภัณฑ์ทั้งหมด
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                to="/option7/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#0C1B33]/20 bg-white px-8 py-4 text-[15px] font-semibold text-[#0C1B33] transition hover:border-[#4A78A8]"
              >
                เข้าใจระบบ Dr.Q<span className="text-[#E53935]">+</span>
              </Link>
            </div>
          </div>

          {/* Right — BIG product family stage */}
          <div className="relative">
            {/* Stage panel — visible gradient + soft shadow */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-b from-[#F6F8FA] via-white to-white shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_4px_rgba(12,27,51,0.03)]" />

            <div className="relative grid grid-cols-3 gap-3 p-3 sm:gap-5 sm:p-5">
              {products.map((p, i) => (
                <Link
                  key={p.slug}
                  to={`/option7/products/${p.slug}`}
                  className="group relative aspect-[3/4.2]"
                  style={{ transform: `translateY(${i === 1 ? -32 : 0}px)` }}
                >
                  <div
                    className="absolute inset-0 overflow-hidden rounded-xl border border-[#E5EAF0] bg-white transition group-hover:border-[#0C1B33]/30 group-hover:shadow-[0_4px_8px_rgba(12,27,51,0.04),0_24px_48px_rgba(12,27,51,0.12)]"
                    style={{
                      background: `linear-gradient(to bottom, ${p.pastelColor}, #FFFFFF 72%)`,
                    }}
                  >
                    <BottlePackshot product={p} size="lg" />
                    {/* SKU accent strip */}
                    <div
                      className="absolute left-0 top-0 h-full w-1"
                      style={{ backgroundColor: p.accentColor }}
                      aria-hidden
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* SKU caption row */}
            <div className="relative mt-6 grid grid-cols-3 gap-3 px-3 text-center sm:gap-5 sm:px-5">
              {products.map((p, i) => (
                <div
                  key={p.slug}
                  style={{ transform: `translateY(${i === 1 ? -32 : 0}px)` }}
                >
                  <div
                    className="text-[10.5px] font-bold uppercase tracking-[0.06em]"
                    style={{ color: p.accentColor }}
                  >
                    {p.brandLabel}
                  </div>
                  <div className="mt-1 text-[11.5px] font-semibold leading-[1.3] text-[#0C1B33]">
                    {p.displayNameTH}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §B — Active Formulary (Bestsellers / Catalogue) */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-24">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Active Formulary"
              title={
                <>
                  3 สูตรของ Dr.Q
                  <span className="text-[#E53935]">+</span>
                  <br />
                  ที่ออกแบบเป็นระบบเดียวกัน
                </>
              }
            />
            <Link
              to="/option7/products"
              className="hidden text-[12.5px] font-semibold text-[#0C1B33] underline decoration-[#E53935] decoration-2 underline-offset-[6px] md:inline-flex"
            >
              ดูสินค้าทั้งหมด →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* §C — Choose by Concern */}
      <section className="border-b border-[#E5EAF0] bg-[#F6F8FA]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-24">
          <SectionHeading
            eyebrow="Choose by Concern"
            title={
              <>
                เลือกตามปัญหา
                <br />
                ที่อยากดูแล
              </>
            }
            subtitle="In-and-Out Hair Care System — เลือกดูแลแบบเฉพาะจุด หรือใช้ครบทั้งระบบ"
          />
          <div className="mt-12">
            <ConcernGrid />
          </div>
        </div>
      </section>

      {/* §D — Trust Principles (commercial trust cards) */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-24">
          <div className="mx-auto max-w-[760px] text-center">
            <SectionHeading
              eyebrow="Why Dr.Q+"
              title={
                <>
                  ออกแบบโดยยึด
                  <br />
                  หลัก 4 ข้อ
                </>
              }
              subtitle="หลัก 4 ข้อนี้คือเกณฑ์ที่สูตรของ Dr.Q+ ทุกตัวต้องผ่าน — ก่อนเข้าตลาด"
              align="center"
            />
          </div>
          <div className="mt-12">
            <TrustPrinciples />
          </div>
        </div>
      </section>

      {/* §E — In-and-Out System (3-axis visual) */}
      <section className="border-b border-[#E5EAF0] bg-[#F6F8FA]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="In-and-Out System"
            title={
              <>
                ระบบเดียว · 3 ผลิตภัณฑ์
                <br />
                <span className="text-[#4A78A8]">ภายใน · ภายนอก · สมดุลลำไส้</span>
              </>
            }
            subtitle="3 SKU ออกแบบให้ใช้คู่กันได้ — แต่ละแกนดูแลคนละเรื่อง แต่เกี่ยวข้องกันใต้ระบบเดียวกัน"
          />
          <div className="mt-12">
            <InAndOutSystem />
          </div>
        </div>
      </section>

      {/* §F — Brand Doctrine + Evidence (further down, less prominent) */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-end md:gap-16">
            <SectionHeading
              eyebrow="Brand Doctrine"
              title="หลักการของ Dr.Q+"
            />
            <p className="text-[15px] font-medium leading-[1.7] text-[#4A5567] md:text-[16px]">
              สำหรับทีมที่อยากรู้ลึกลงไปอีก — นี่คือ doctrine ภายในที่
              Dr.Q+ ใช้ตัดสินใจทุก ingredient ที่จะอยู่ในสูตรของเรา
            </p>
          </div>
          <div className="mt-10">
            <IngredientPhilosophy />
          </div>
          <div className="mt-14 max-w-[70ch]">
            <SectionHeading
              eyebrow="Formulation System"
              title="4 ชั้นของทุกสูตร"
              subtitle="โครงสร้างที่เชื่อม Ingredient → Mechanism → Safe Dose → Everyday Use"
            />
          </div>
          <div className="mt-8">
            <EvidencePyramid />
          </div>
        </div>
      </section>

      {/* §G — Closing CTA + Disclaimer */}
      <section className="bg-[#0C1B33] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-24">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
            <div>
              <h2 className="max-w-[18ch] text-[34px] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-[52px]">
                เริ่มต้นใช้ Dr.Q
                <span className="text-[#E53935]">+</span>
                <br />
                <span className="text-[#7DC8E8]">วันนี้</span>
              </h2>
              <p className="mt-6 max-w-[55ch] text-[15px] font-medium leading-[1.7] text-slate-300">
                ANNU-Plus ดูแลภายใน · Hair Serum ดูแลภายนอก · BioCaps ดูแลสมดุลลำไส้ —
                เลือกตามปัญหาที่อยากดูแล หรือใช้คู่กันทั้งระบบ
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/option7/products"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#0C1B33] transition hover:bg-[#F6F8FA]"
                >
                  ดูสินค้าทั้งหมด
                  <ArrowRight size={15} strokeWidth={2.5} />
                </Link>
                <Link
                  to="/option7/ingredients"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 px-7 py-3.5 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
                >
                  ดูสารสำคัญทั้งหมด
                </Link>
              </div>
            </div>
            <ul className="space-y-3 self-end">
              {[
                ["No hype", "ไม่ใช่ภาษาขาย"],
                ["No trend-chasing", "ไม่ใส่สารตามกระแส"],
                ["No complexity without reason", "ไม่ซับซ้อนเพื่อโชว์"],
                ["No megadose marketing", "ใช้ dose ตาม อย."],
              ].map(([en, th]) => (
                <li
                  key={en}
                  className="flex items-start gap-3 border-t border-white/10 pt-3"
                >
                  <span className="mt-1.5 inline-block h-1 w-2 bg-[#E53935]" />
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-white">
                      {en}
                    </div>
                    <div className="text-[12.5px] font-medium text-slate-400">
                      {th}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory disclaimer */}
          <div className="mt-14 border-t border-white/10 pt-8">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
              คำเตือนตาม อย.
            </div>
            <p className="mt-2 max-w-[80ch] text-[12.5px] font-medium leading-[1.7] text-slate-300">
              {option7Disclaimer}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
