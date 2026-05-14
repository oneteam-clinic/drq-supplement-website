import { Link } from "react-router-dom";
import { ShieldCheck, Microscope, GitBranch } from "lucide-react";
import SectionHeading from "@/components/option6/SectionHeading";
import { doctrinePillars, trustPoints } from "@/data/brand";

export default function Option6AboutPage() {
  return (
    <div className="bg-[#FBF9F4]">
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#3A6EA5]/25 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="หลักการแบรนด์"
            title={
              <>
                Precision over Quantity
                <br />
                Evidence before Marketing
              </>
            }
            subtitle="Dr.Q ไม่ใช่ลำดับสินค้า — เป็น formulation system ที่ออกแบบทั้ง portfolio ตั้งแต่ doctrine, mechanism, dose policy ไปจนถึง packaging"
          />
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Doctrine Pillars"
            title={
              <>
                หกหลัก
                <br />
                ที่ใช้กับทุกสูตรของเรา
              </>
            }
            subtitle="ทุกสูตรต้องผ่านเกณฑ์เหล่านี้ก่อนถูกอนุมัติ — และทุกสารต้องอธิบายได้ว่าอยู่เพราะอะไร"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {doctrinePillars.map((p, i) => {
              const pastels = [
                "from-[#EAF1FA]",
                "from-[#E6EFE8]",
                "from-[#F5EFE6]",
                "from-[#F0E9F4]",
                "from-[#F5E9F0]",
                "from-[#E8E4F0]",
              ];
              const inks = [
                "#3A6EA5",
                "#5A8A6B",
                "#A88652",
                "#7A6BA0",
                "#C089A8",
                "#7A6BA0",
              ];
              return (
                <article
                  key={p.id}
                  className={`rounded-[28px] border border-white bg-gradient-to-br ${pastels[i % pastels.length]} via-white to-white p-7 transition hover:-translate-y-0.5 md:p-8`}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/85 font-mono text-[12px] font-semibold tabular-nums text-[#0F1B30] shadow-[0_1px_2px_rgba(15,27,48,0.06)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: inks[i % inks.length] }}
                  >
                    Principle
                  </div>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-[1.2] tracking-tightish text-[#0F1B30]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-[#5C5147]">
                    {p.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <SectionHeading
              eyebrow="Methodology"
              title={
                <>
                  4 ขั้นตอน
                  <br />
                  ก่อนเป็นสูตรจริง
                </>
              }
              subtitle="ทุกสูตรต้องผ่าน 4 ขั้นนี้ — ถ้าไม่ผ่าน จะถูกถอดออก ไม่ได้ ‘ผ่อน’"
            />
            <ol className="space-y-4">
              {[
                {
                  k: "01",
                  t: "Mechanism Review",
                  d: "เลือก pathway ที่ต้องการ effect — เขียน diagram",
                  Icon: Microscope,
                  hue: "from-[#EAF1FA]",
                  ink: "#3A6EA5",
                },
                {
                  k: "02",
                  t: "Ingredient Audit",
                  d: "list candidate ingredients → ตัดที่หลักฐานต่ำกว่า moderate",
                  Icon: GitBranch,
                  hue: "from-[#E6EFE8]",
                  ink: "#5A8A6B",
                },
                {
                  k: "03",
                  t: "Dose Calibration",
                  d: "ปรับ dose ทุกตัวให้อยู่ใน effective-dose floor",
                  Icon: ShieldCheck,
                  hue: "from-[#F5EFE6]",
                  ink: "#A88652",
                },
                {
                  k: "04",
                  t: "Final Approval",
                  d: "ตรวจซ้ำ + คำกล่าวอ้าง + safety profile ก่อนผลิต",
                  Icon: ShieldCheck,
                  hue: "from-[#F0E9F4]",
                  ink: "#7A6BA0",
                },
              ].map(({ k, t, d, Icon, hue, ink }) => (
                <li
                  key={k}
                  className={`grid grid-cols-[auto_1fr] items-center gap-5 rounded-[28px] border border-white bg-gradient-to-br ${hue} via-white to-white p-6 md:grid-cols-[60px_auto_1fr] md:gap-6 md:p-7`}
                >
                  <span
                    className="hidden font-mono text-[13px] font-semibold uppercase tracking-[0.22em] tabular-nums md:block"
                    style={{ color: ink }}
                  >
                    {k}
                  </span>
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 shadow-[0_1px_2px_rgba(15,27,48,0.06)]"
                    style={{ color: ink }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 md:hidden">
                      <span
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] tabular-nums"
                        style={{ color: ink }}
                      >
                        {k}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-[16px] font-semibold leading-tight tracking-tightish text-[#0F1B30] md:mt-0 md:text-[17px]">
                      {t}
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.7] text-[#5C5147] md:text-[14px]">
                      {d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <SectionHeading eyebrow="Trust" title="ทำไมเชื่อถือ Dr.Q ได้" align="center" />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {trustPoints.map((t, i) => (
              <li
                key={i}
                className="rounded-3xl border border-[#0F1B30]/8 bg-white p-7"
              >
                <div className="text-[10px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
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

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-20">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F1B30] to-[#1F4677] p-10 text-center text-white md:p-16">
            <h2 className="font-display text-[30px] font-semibold leading-tight tracking-tightish text-balance md:text-[44px]">
              พร้อมเริ่มใช้ Dr.Q?
            </h2>
            <p className="mx-auto mt-4 max-w-[50ch] text-[14px] text-white/80">
              เลือกสูตรที่เหมาะกับเป้าหมายของคุณ — หรืออ่านงานวิจัยเบื้องหลังก่อนตัดสินใจ
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/option6/products"
                className="rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold text-[#0F1B30]"
              >
                ดูผลิตภัณฑ์
              </Link>
              <Link
                to="/option6/blog"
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
