import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Microscope,
  Activity,
  Sparkles,
  GitBranch,
  Stethoscope,
} from "lucide-react";
import SectionHeading from "@/components/option5/SectionHeading";
import ProductCard from "@/components/option5/ProductCard";
import BlogCard from "@/components/option5/BlogCard";
import MechanismMap from "@/components/option5/MechanismMap";
import { products } from "@/data/products";
import { doctrinePillars, customerBenefits } from "@/data/brand";
import { blogPosts } from "@/data/blog";

export default function Option5HomePage() {
  return (
    <div className="bg-[#FAFAF7] text-[#0F1B30]">
      {/* HERO — split + radial gradient backdrop */}
      <section className="relative overflow-hidden border-b border-[#0F1B30]/8">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#3A6EA5]/20 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#E8EFF8] to-transparent blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-[1240px] gap-12 px-6 py-20 md:grid-cols-[1.15fr_1fr] md:items-center md:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A6EA5] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A6EA5]" />
              Scientific Premium · Evidence-led
            </div>
            <h1 className="mt-6 text-[42px] font-semibold leading-[1.04] tracking-tight text-[#0F1B30] md:text-[68px]">
              Precision Supplement,
              <br />
              <span className="bg-gradient-to-r from-[#3A6EA5] to-[#1F4677] bg-clip-text text-transparent">
                Designed by Evidence.
              </span>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[16px] leading-relaxed text-[#5A6478] md:text-[17px]">
              อาหารเสริมและเซรั่มที่ออกแบบรอบกลไกชีวภาพจริง ใช้สารสำคัญในระดับที่งานวิจัยใช้
              และทุกส่วนผสมต้องตอบได้ว่าอยู่เพราะอะไร
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/option5/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.18)] transition hover:bg-[#1B2F50]"
              >
                ดูผลิตภัณฑ์
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/option5/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white/70 px-7 py-3.5 text-[14px] font-medium text-[#0F1B30] backdrop-blur transition hover:border-[#0F1B30]/30"
              >
                ดูหลักการออกแบบสูตร
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#0F1B30]/10 pt-8">
              <Stat label="Doctrine pillars" value="06" />
              <Stat label="Active products" value="03" />
              <Stat label="Mechanism layers" value="14" />
            </dl>
          </div>

          {/* Right — mechanism map (Option 1 carryover, restyled) */}
          <div className="relative">
            <MechanismMap />
          </div>
        </div>
      </section>

      {/* §02 — Brand Doctrine */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <SectionHeading
            eyebrow="Brand Doctrine"
            title={
              <>
                หกหลัก ที่ใช้กับ
                <br />
                <span className="text-[#3A6EA5]">ทุกสูตรของเรา</span>
              </>
            }
            subtitle="ทุกสูตรต้องผ่านเกณฑ์เหล่านี้ก่อนถูกอนุมัติ — ไม่มีสูตรที่ ‘เกือบผ่าน’ ปล่อยออกจากสตูดิโอ"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctrinePillars.map((p, i) => (
              <article
                key={p.id}
                className="rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-7 transition hover:bg-white hover:shadow-[0_2px_4px_rgba(15,27,48,0.04),0_10px_30px_rgba(15,27,48,0.06)]"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3A6EA5]">
                  Principle · {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-[20px] font-semibold leading-tight tracking-tight text-[#0F1B30]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5A6478]">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §03 — Featured products */}
      <section className="border-t border-[#0F1B30]/8 bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Featured Products"
              title={
                <>
                  สามผลิตภัณฑ์,
                  <br />
                  <span className="text-[#3A6EA5]">ออกแบบเป็นระบบเดียวกัน</span>
                </>
              }
            />
            <Link
              to="/option5/products"
              className="hidden rounded-full border border-[#0F1B30]/15 bg-white px-5 py-2.5 text-[12px] font-medium text-[#0F1B30] md:inline-flex"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* §04 — Evidence architecture */}
      <section className="border-t border-[#0F1B30]/8 bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <SectionHeading
              eyebrow="Evidence Architecture"
              title={
                <>
                  ทุกสารต้องตอบ
                  <br />
                  <span className="text-[#3A6EA5]">4 คำถาม</span>
                </>
              }
              subtitle="ก่อนเข้าสู่สูตร ทุก ingredient ต้องผ่านเกณฑ์ทั้ง 4 ด้าน — ไม่มีตัวที่อยู่เพราะ trend หรือ marketing"
            />
            <ol className="space-y-3">
              {[
                {
                  k: "01",
                  t: "Mechanism",
                  d: "อธิบาย pathway ที่สารตัวนี้เกี่ยวข้องอย่างชัดเจน",
                  Icon: Microscope,
                },
                {
                  k: "02",
                  t: "Dose",
                  d: "อยู่ในระดับที่งานวิจัยใช้จริง — ไม่ใช่ระดับฉลาก",
                  Icon: Activity,
                },
                {
                  k: "03",
                  t: "Evidence",
                  d: "ระดับหลักฐานต้องอย่างน้อย Moderate ในงานที่เกี่ยวข้อง",
                  Icon: ShieldCheck,
                },
                {
                  k: "04",
                  t: "Perception Role",
                  d: "อธิบายได้ว่าตัวนี้มีบทบาทอะไรในแบรนด์ — Hero, Anchor, Co-factor",
                  Icon: GitBranch,
                },
              ].map(({ k, t, d, Icon }) => (
                <li
                  key={k}
                  className="grid grid-cols-[60px_auto_1fr] items-center gap-5 rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-5"
                >
                  <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#3A6EA5]">
                    {k}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFF8] text-[#3A6EA5]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-[#0F1B30]">
                      {t}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#5A6478]">
                      {d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* §05 — Doctor / Trust strip */}
      <section className="border-t border-[#0F1B30]/8 bg-gradient-to-br from-[#0F1B30] to-[#1F4677] text-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
                <Stethoscope size={12} />
                Doctor-led Studio
              </div>
              <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-tight md:text-[48px]">
                ออกแบบโดยทีมที่อ่านงานวิจัย
                <br />
                <span className="text-[#7AA9D8]">ก่อนเขียนฉลาก</span>
              </h2>
              <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-white/75">
                Dr.Q พัฒนาโดยทีมที่ทำงานกับวรรณกรรมทางคลินิก ผ่านขั้นตอน mechanism review,
                ingredient audit และ dose calibration ก่อนถูกอนุมัติเป็นสูตรจริง
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["GMP", "ISO 22000", "HALAL"].map((b) => (
                <div
                  key={b}
                  className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 text-center backdrop-blur"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-white">
                    {b}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-white/60">
                    Certified
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §06 — Customer benefits */}
      <section className="bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <SectionHeading
            eyebrow="Customer Benefit"
            title={
              <>
                คุณค่าที่คุณได้
                <br />
                <span className="text-[#3A6EA5]">เมื่อเลือกใช้ Dr.Q</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {customerBenefits.map((b) => (
              <div
                key={b.id}
                className="rounded-3xl border border-[#0F1B30]/10 bg-white p-7"
              >
                <Sparkles size={20} className="text-[#3A6EA5]" />
                <div className="mt-4 text-[16px] font-semibold leading-tight text-[#0F1B30]">
                  {b.title}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5A6478]">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §07 — Research / Blog teaser */}
      <section className="border-t border-[#0F1B30]/8 bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Research & Notes"
              title={
                <>
                  อ่านงานวิจัย
                  <br />
                  <span className="text-[#3A6EA5]">เบื้องหลังสูตร</span>
                </>
              }
              subtitle="บันทึกจากสตูดิโอ — งานวิจัยที่ใช้ตัดสินใจ, mechanism note, และอัปเดตของผลิตภัณฑ์"
            />
            <Link
              to="/option5/blog"
              className="hidden rounded-full bg-[#0F1B30] px-5 py-2.5 text-[12px] font-medium text-white md:inline-flex"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-24">
          <div className="overflow-hidden rounded-[36px] border border-[#0F1B30]/10 bg-gradient-to-br from-white via-[#F5F8FB] to-[#E8EFF8] p-10 text-center md:p-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3A6EA5] backdrop-blur">
              เริ่มต้นใช้ Dr.Q
            </div>
            <h2 className="mx-auto mt-5 max-w-[24ch] text-[32px] font-semibold leading-[1.1] tracking-tight text-[#0F1B30] md:text-[48px]">
              เลือกสูตรที่เหมาะกับ
              <span className="text-[#3A6EA5]"> เป้าหมายของคุณ</span>
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/option5/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.18)] transition hover:bg-[#1B2F50]"
              >
                ดูผลิตภัณฑ์ทั้งหมด
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/option5/blog"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white px-7 py-3.5 text-[14px] font-medium text-[#0F1B30]"
              >
                อ่านงานวิจัย
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5A6478]">
        {label}
      </dt>
      <dd className="mt-2 text-[34px] font-semibold tracking-tight text-[#0F1B30] tabular-nums">
        {value}
      </dd>
    </div>
  );
}
