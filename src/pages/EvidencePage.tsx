import SectionHeading from "@/components/SectionHeading";
import EvidenceCard from "@/components/EvidenceCard";
import CTASection from "@/components/CTASection";
import { products } from "@/data/products";

const policyExplain = [
  {
    label: "Clinical-dose",
    body: "ใช้ปริมาณตามช่วงที่งานวิจัยทางคลินิกอ้างอิง — สำหรับสารที่เป็น Hero",
  },
  {
    label: "Effective-dose",
    body: "ปริมาณที่งานวิจัยปรากฏผล แต่อาจไม่จำเป็นต้องสูงสุดของช่วง — สำหรับสารกลไกหลัก",
  },
  {
    label: "Co-factor",
    body: "ปริมาณเพียงพอที่จะทำหน้าที่ co-factor ของกระบวนการ — ไม่ใช่ Hero",
  },
  {
    label: "Carrier-dose",
    body: "ปริมาณที่ออกแบบเพื่อช่วย bioavailability หรือเสถียรภาพของสูตร",
  },
];

export default function EvidencePage() {
  // Aggregate ingredient cards across products (dedup by name)
  const allIngredients = products.flatMap((p) => p.ingredientTable);
  const seen = new Set<string>();
  const unique = allIngredients.filter((ing) => {
    if (seen.has(ing.name)) return false;
    seen.add(ing.name);
    return true;
  });

  return (
    <>
      {/* HERO */}
      <section className="border-b border-silver-200 bg-bone-50">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Evidence architecture"
            title="ทุกสารใน Dr.Q ต้องตอบ 4 คำถาม"
            body="หน้านี้คือกระดูกสันหลังของแบรนด์ — เป็นชั้นที่อธิบายว่า เราตัดสินใจอย่างไรว่าสารใดคู่ควรอยู่ในสูตร"
          />
        </div>
      </section>

      {/* THE 4 QUESTIONS */}
      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              t: "Mechanism",
              d: "อธิบายได้ว่าสารทำงานอย่างไรในระดับชีวภาพ ไม่ใช่ ‘บำรุง’ ลอย ๆ",
            },
            {
              n: "02",
              t: "Evidence",
              d: "ระบุระดับ — Strong / Moderate / Emerging — ตามวรรณกรรมจริง",
            },
            {
              n: "03",
              t: "Dose",
              d: "Clinical / Effective / Co-factor / Carrier — มีนโยบายที่ตรวจสอบได้",
            },
            {
              n: "04",
              t: "Brand role",
              d: "บทบาทของสารต่อภาพลักษณ์แบรนด์ที่ตั้งใจ ไม่ใช่ใส่เพื่อตัวเลข",
            },
          ].map((q) => (
            <article key={q.n} className="card flex h-full flex-col gap-3 p-6">
              <span className="num-badge">{q.n}</span>
              <h3 className="text-lg font-semibold text-ink-900">{q.t}</h3>
              <p className="text-sm leading-relaxed text-silver-500">{q.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DOSE POLICY EXPLAIN */}
      <section className="bg-bone-100">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Dose policy"
            title="เราจัดประเภท dose แบบนี้"
            body="แทนที่จะใส่ ‘เท่าที่ดูดี’ เรามีนโยบายชัดเจนว่าทำไมแต่ละสารมีปริมาณนั้น"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {policyExplain.map((p, i) => (
              <article key={p.label} className="card-soft flex h-full flex-col gap-3 p-6">
                <span className="text-[11px] uppercase tracking-widerish text-silver-400 tabular-nums">
                  {String(i + 1).padStart(2, "0")} / 04
                </span>
                <h3 className="text-base font-semibold text-ink-900">{p.label}</h3>
                <p className="text-sm leading-relaxed text-silver-500">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EVIDENCE LEVELS */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Evidence levels"
          title="ความหมายของระดับหลักฐาน"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { dot: "bg-ink-900", label: "Strong", body: "หลักฐานทางคลินิกชัดเจน — ใช้ในเอกสารแนวทางสุขภาพ" },
            { dot: "bg-clinic-500", label: "Moderate", body: "งานวิจัยสนับสนุน แต่ขอบเขตและขนาดตัวอย่างยังจำกัด" },
            { dot: "bg-signal-amber", label: "Emerging", body: "หลักฐานเริ่มต้น — Dr.Q ใช้เฉพาะกรณีกลไกชัดและบทบาทเสริม" },
          ].map((row) => (
            <div key={row.label} className="card flex items-start gap-4 p-6">
              <span className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full ${row.dot}`} />
              <div>
                <p className="text-base font-semibold text-ink-900">{row.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-silver-500">{row.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INGREDIENT EVIDENCE GRID */}
      <section className="bg-white">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Ingredient catalog"
            title="ทุกสารที่อยู่ในผลิตภัณฑ์ Dr.Q"
            body="คลิกผลิตภัณฑ์เพื่อดูรายละเอียด dose และ context ในสูตรนั้น ๆ"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {unique.map((ing) => (
              <EvidenceCard
                key={ing.name}
                ingredient={ing.name}
                mechanism={ing.mechanism}
                evidence={ing.evidence}
                dosePolicy={ing.dosePolicy}
                perceptionRole={ing.perceptionRole}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Apply this lens"
        title="ดูว่ากรอบนี้ใช้กับสูตรจริงอย่างไร"
        body="เริ่มจากผลิตภัณฑ์ Flagship — Dr.Q Hair Vitamin"
        primary={{ label: "ดู Dr.Q Hair Vitamin", to: "/products/hair-vitamin" }}
        secondary={{ label: "อ่านหลักการแบรนด์", to: "/about" }}
      />
    </>
  );
}
