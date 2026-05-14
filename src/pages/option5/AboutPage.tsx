import { Link } from "react-router-dom";
import { ShieldCheck, Microscope, GitBranch } from "lucide-react";
import SectionHeading from "@/components/option5/SectionHeading";
import { doctrinePillars, trustPoints } from "@/data/brand";

export default function Option5AboutPage() {
  return (
    <div className="bg-[#FAFAF7] text-[#0F1B30]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#0F1B30]/8">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#3A6EA5]/15 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="หลักการแบรนด์"
            title={
              <>
                Precision over Quantity.
                <br />
                <span className="text-[#3A6EA5]">Evidence before Marketing.</span>
              </>
            }
            subtitle="Dr.Q ไม่ใช่ลำดับสินค้า — เป็น formulation system ที่ออกแบบทั้ง portfolio ตั้งแต่ doctrine, mechanism, dose policy ไปจนถึง packaging"
          />
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <SectionHeading
            eyebrow="Doctrine Pillars"
            title={
              <>
                หกหลัก, ที่ใช้กับ
                <br />
                <span className="text-[#3A6EA5]">ทุกสูตรของเรา</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctrinePillars.map((p, i) => (
              <article
                key={p.id}
                className="rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-7"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3A6EA5]">
                  Principle · {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-[20px] font-semibold leading-tight text-[#0F1B30]">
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

      {/* Methodology */}
      <section className="border-t border-[#0F1B30]/8 bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <SectionHeading
              eyebrow="Methodology"
              title={
                <>
                  4 ขั้นตอน
                  <br />
                  <span className="text-[#3A6EA5]">ก่อนเป็นสูตรจริง</span>
                </>
              }
              subtitle="ทุกสูตรต้องผ่าน 4 ขั้นนี้ — ถ้าไม่ผ่าน จะถูกถอดออก ไม่ได้ ‘ผ่อน’"
            />
            <ol className="space-y-3">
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
                  Icon: GitBranch,
                },
                {
                  k: "03",
                  t: "Dose Calibration",
                  d: "ปรับ dose ทุกตัวให้อยู่ใน effective-dose floor",
                  Icon: ShieldCheck,
                },
                {
                  k: "04",
                  t: "Final Approval",
                  d: "ตรวจซ้ำ + คำกล่าวอ้าง + safety profile ก่อนผลิต",
                  Icon: ShieldCheck,
                },
              ].map(({ k, t, d, Icon }) => (
                <li
                  key={k}
                  className="grid grid-cols-[60px_auto_1fr] items-center gap-5 rounded-3xl border border-[#0F1B30]/10 bg-white p-5"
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

      {/* Trust */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
          <SectionHeading
            eyebrow="Trust"
            title={
              <>
                ทำไมเชื่อถือ
                <br />
                <span className="text-[#3A6EA5]">Dr.Q ได้</span>
              </>
            }
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {trustPoints.map((t, i) => (
              <li
                key={i}
                className="rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-7"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3A6EA5]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#0F1B30]">
                  {t}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-24">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F1B30] to-[#1F4677] p-10 text-center text-white md:p-16">
            <h2 className="text-[32px] font-semibold leading-tight tracking-tight md:text-[48px]">
              พร้อมเริ่มใช้ Dr.Q?
            </h2>
            <p className="mx-auto mt-4 max-w-[50ch] text-[14px] text-white/75">
              เลือกสูตรที่เหมาะกับเป้าหมายของคุณ — หรืออ่านงานวิจัยเบื้องหลังก่อนตัดสินใจ
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/option5/products"
                className="rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold text-[#0F1B30]"
              >
                ดูผลิตภัณฑ์
              </Link>
              <Link
                to="/option5/blog"
                className="rounded-full border border-white/40 px-7 py-3.5 text-[13px] font-semibold text-white"
              >
                อ่าน Research
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
