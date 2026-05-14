import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { doctrinePillars } from "@/data/brand";

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-silver-200 bg-bone-50">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">Brand doctrine</span>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.1] text-ink-900 sm:text-5xl">
              Dr.Q ไม่ใช่แบรนด์อาหารเสริมทั่วไป —
              เราเป็นระบบสูตรที่ออกแบบจากกลไก
            </h1>
          </div>
          <p className="text-base leading-relaxed text-silver-600">
            หน้านี้บันทึกหลักการ 5 ชั้นที่ Dr.Q ใช้ตัดสินใจทุกอย่าง — ตั้งแต่
            ใส่หรือไม่ใส่สาร, เลือก dose, ไปจนถึงวิธีอธิบายผลิตภัณฑ์ต่อผู้ใช้
          </p>
        </div>
      </section>

      {/* SCIENTIFIC PREMIUM ZONE */}
      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start">
          <SectionHeading
            eyebrow="Layer 01"
            title="Scientific Premium Zone"
            body="เราอยู่ระหว่าง mass-market กับ pharma — เข้าถึงได้แต่ไม่ลดทอน"
          />
          <div className="card-soft p-8">
            <ZoneDiagram />
            <p className="mt-6 text-sm leading-relaxed text-silver-500">
              Mass-market แข่งราคา — Pharma ต้องเป็นยา — Dr.Q เลือกพื้นที่ที่
              ผู้บริโภคได้สูตรระดับงานวิจัย ในรูปแบบที่ใช้ได้จริงทุกวัน
            </p>
          </div>
        </div>
      </section>

      {/* PRECISION OVER QUANTITY */}
      <section className="bg-bone-100">
        <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1 card p-8">
            <p className="text-[11px] uppercase tracking-widerish text-silver-400">
              Comparison
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-silver-200 p-4">
                <p className="font-semibold text-ink-900">แบรนด์ทั่วไป</p>
                <ul className="mt-3 space-y-2 text-silver-500">
                  <li>· รวมสารให้เยอะ</li>
                  <li>· ฉลากดูเต็ม</li>
                  <li>· dose มักไม่ระบุ</li>
                  <li>· อธิบายเชิง marketing</li>
                </ul>
              </div>
              <div className="rounded-xl border border-ink-900/20 bg-ink-900 p-4 text-bone-50">
                <p className="font-semibold">Dr.Q</p>
                <ul className="mt-3 space-y-2 text-clinic-200">
                  <li>· เลือกสารตามกลไก</li>
                  <li>· ฉลากต้องอธิบายได้</li>
                  <li>· dose มีนโยบาย</li>
                  <li>· อธิบายเชิงกลไก</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <SectionHeading
              eyebrow="Layer 02"
              title="Precision over Quantity"
              body="เราเลือก fewer, clearer ingredients ที่มี mechanism ชัดเจน — แทนการใส่ทุกอย่างที่ตลาดพูดถึง"
            />
          </div>
        </div>
      </section>

      {/* DOSE INTEGRITY */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Layer 03"
          title="Dose Integrity Policy"
          body="ไม่มี megadose เพื่อทำการตลาด ไม่มี underdose เพื่อตัดต้นทุน — มีเพียง dose ที่อธิบายได้"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Clinical-dose", d: "ตามช่วงที่งานวิจัยใช้จริง" },
            { t: "Effective-dose", d: "ปรากฏผล ไม่จำเป็นต้องเต็ม top-end" },
            { t: "Co-factor", d: "ทำหน้าที่ระดับ co-factor พอเหมาะ" },
            { t: "Carrier-dose", d: "ช่วย bioavailability / stability" },
          ].map((p, i) => (
            <article key={p.t} className="card flex h-full flex-col gap-3 p-6">
              <span className="text-[11px] uppercase tracking-widerish text-silver-400 tabular-nums">
                {String(i + 1).padStart(2, "0")} / 04
              </span>
              <p className="text-base font-semibold text-ink-900">{p.t}</p>
              <p className="text-sm leading-relaxed text-silver-500">{p.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCT ARCHITECTURE */}
      <section className="bg-ink-900 text-bone-50">
        <div className="container-page py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
            <div className="max-w-prose2">
              <span className="text-[11px] uppercase tracking-widerish text-clinic-300">
                Layer 04
              </span>
              <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-4xl">
                Product Architecture Model
              </h2>
              <p className="mt-4 text-base leading-relaxed text-clinic-200">
                Dr.Q ไม่ใช่ลำดับสินค้าแยกชิ้น — ทุกผลิตภัณฑ์ออกแบบให้
                ทำงานเป็นระบบ ไม่ทับซ้อนกันโดยไม่จำเป็น
              </p>
            </div>

            <ol className="grid gap-3">
              {[
                {
                  t: "Ingredient",
                  d: "เลือกสารที่มีกลไกชัด ไม่ทับซ้อนเป้าหมายอื่น",
                },
                {
                  t: "Mechanism",
                  d: "วาง mechanism map ก่อนเริ่มสูตร",
                },
                {
                  t: "Positioning",
                  d: "บทบาทของผลิตภัณฑ์ในระบบ Dr.Q ทั้งหมด",
                },
                {
                  t: "Brand perception",
                  d: "วิธีที่ผลิตภัณฑ์สื่อสารกับผู้ใช้และตลาด",
                },
              ].map((step, i) => (
                <li
                  key={step.t}
                  className="flex items-start gap-4 rounded-2xl border border-bone-50/10 bg-bone-50/[0.04] p-5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bone-50/10 text-xs font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{step.t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-clinic-200">
                      {step.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3-5 YEAR FOUNDATION */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Layer 05"
          title="3–5 Year Brand Foundation"
          body="หลักการเหล่านี้ออกแบบให้คงที่ — แบรนด์อาจเพิ่มผลิตภัณฑ์ แต่หลักการจะไม่เปลี่ยนตามเทรนด์"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {doctrinePillars.slice(0, 3).map((d, i) => (
            <article key={d.id} className="card flex h-full flex-col gap-3 p-6">
              <span className="num-badge">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-base font-semibold text-ink-900">{d.title}</h3>
              <p className="text-sm leading-relaxed text-silver-500">{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="See it in practice"
        title="ดูว่าหลักการเหล่านี้แปลเป็นสูตรจริงอย่างไร"
        primary={{ label: "ดูผลิตภัณฑ์", to: "/products" }}
        secondary={{ label: "อ่าน Evidence Architecture", to: "/evidence" }}
      />
    </>
  );
}

function ZoneDiagram() {
  return (
    <svg viewBox="0 0 360 120" className="w-full">
      <rect x="0" y="50" width="360" height="20" rx="10" fill="#ECEEF1" />
      <rect x="0" y="50" width="120" height="20" rx="10" fill="#E2DFD6" />
      <rect x="240" y="50" width="120" height="20" rx="10" fill="#CBD8E8" />
      <text x="60" y="44" textAnchor="middle" fontFamily="Inter" fontSize="10" fill="#646B74">
        Mass-market
      </text>
      <text x="180" y="44" textAnchor="middle" fontFamily="Inter" fontSize="10" fontWeight="600" fill="#0B1F3A">
        Scientific Premium · Dr.Q
      </text>
      <text x="300" y="44" textAnchor="middle" fontFamily="Inter" fontSize="10" fill="#646B74">
        Pharma
      </text>
      <circle cx="180" cy="60" r="9" fill="#0B1F3A" />
      <circle cx="180" cy="60" r="16" fill="#0B1F3A" opacity="0.12" />
      <text x="180" y="100" textAnchor="middle" fontFamily="Inter" fontSize="10" fill="#0B1F3A" fontWeight="500">
        Accessible · Uncompromised · Evidence-led
      </text>
    </svg>
  );
}
