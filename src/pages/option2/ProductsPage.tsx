import PrescriptionCard from "@/components/option2/PrescriptionCard";
import { products } from "@/data/products";

export default function Option2ProductsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#FBF7EF]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#1E5A6B]">
            Active Formulary · 2024 Edition
          </div>
          <h1 className="mt-3 font-serif text-[42px] leading-tight text-[#0E1E36] md:text-[56px]">
            The Formulary
          </h1>
          <p className="mt-4 max-w-[60ch] text-[14px] leading-[1.85] text-slate-600">
            ทุกสูตรของ Dr.Q ผ่านขั้นตอน Mechanism Review · Evidence Audit ·
            Dose Integrity ก่อนถูกบรรจุเข้าฐานข้อมูลฉบับนี้
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6FA]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {products.map((p, i) => (
              <PrescriptionCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-16 md:grid-cols-3">
          {[
            {
              k: "Mechanism-First",
              d: "ทุกผลิตภัณฑ์เริ่มจาก mechanism diagram ก่อนกำหนดส่วนผสม",
            },
            {
              k: "Effective Dose Floor",
              d: "ทุกสาร active ต้องผ่าน effective-dose floor ที่งานวิจัยใช้จริง",
            },
            {
              k: "Reviewed Labels",
              d: "ฉลากผ่านการตรวจสอบระดับ claim และ dose ก่อนเผยแพร่",
            },
          ].map(({ k, d }) => (
            <div
              key={k}
              className="border-l-2 border-[#1E5A6B] bg-white pl-5 py-2"
            >
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#1E5A6B]">
                {k}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
