import { useState } from "react";
import SectionHeading from "@/components/option5/SectionHeading";
import ProductCard from "@/components/option5/ProductCard";
import { products, productCategories } from "@/data/products";

export default function Option5ProductsPage() {
  const [filter, setFilter] = useState<string>("all");
  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FAFAF7] text-[#0F1B30]">
      <section className="relative overflow-hidden border-b border-[#0F1B30]/8">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#3A6EA5]/15 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-20">
          <SectionHeading
            eyebrow="Active Formulary"
            title={
              <>
                ผลิตภัณฑ์ทั้งหมด
                <br />
                <span className="text-[#3A6EA5]">ของ Dr.Q</span>
              </>
            }
            subtitle="แต่ละสูตรเริ่มจาก mechanism diagram ผ่าน ingredient audit และ dose calibration ก่อนถูกอนุมัติ"
          />

          <div className="mt-10 flex flex-wrap gap-2">
            {productCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={[
                  "rounded-full border px-5 py-2.5 text-[13px] font-medium transition",
                  filter === c.id
                    ? "border-[#0F1B30] bg-[#0F1B30] text-white"
                    : "border-[#0F1B30]/15 bg-white text-[#0F1B30] hover:border-[#0F1B30]/30",
                ].join(" ")}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-12 text-center text-[14px] text-[#5A6478]">
              ยังไม่มีสินค้าในหมวดนี้
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-[#0F1B30]/8 bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-20 md:grid-cols-3">
          {[
            ["Mechanism-First", "ทุกผลิตภัณฑ์เริ่มจาก mechanism diagram ก่อนกำหนดสูตร"],
            ["Effective Dose", "ทุกสาร active ผ่าน effective-dose floor ที่งานวิจัยใช้จริง"],
            ["Open Evidence", "ระบุระดับหลักฐานต่อ ingredient ทุกตัวอย่างโปร่งใส"],
          ].map(([k, d]) => (
            <div key={k} className="rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#3A6EA5]">
                {k}
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5A6478]">
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
