import { useState } from "react";
import BenefitCard from "@/components/option3/BenefitCard";
import { products, productCategories } from "@/data/products";

export default function Option3ProductsPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FBF9F4]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#7AA9D8]/30 to-transparent blur-3xl" />
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16 md:py-20">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
            สินค้าทั้งหมด
          </div>
          <h1 className="mt-2 text-[40px] font-semibold leading-tight text-[#27425C] md:text-[56px]">
            ทุกสูตร ออกแบบรอบกลไกจริง
          </h1>
          <p className="mt-4 max-w-[60ch] text-[14px] leading-relaxed text-[#5C5147]">
            เลือกตามเป้าหมายของคุณ — ทุกสูตรเลือกใช้สาร active
            ในระดับที่งานวิจัยรองรับ ใช้ทุกวันได้สบายใจ
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {productCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={[
                  "rounded-full border px-4 py-2 text-[13px] font-medium transition",
                  filter === c.id
                    ? "border-[#27425C] bg-[#27425C] text-white"
                    : "border-[#27425C]/15 bg-white text-[#27425C] hover:border-[#27425C]/30",
                ].join(" ")}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {filtered.map((p) => (
              <BenefitCard key={p.slug} product={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-8 text-center text-[14px] text-[#5C5147]">
              ยังไม่มีสินค้าในหมวดนี้
            </p>
          )}
        </div>
      </section>

      {/* Bundle pitch */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#E5EFF8] via-[#FBF9F4] to-[#F5EFE6] p-10 md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                  Routine Bundle
                </div>
                <h2 className="mt-2 text-[28px] font-semibold leading-tight text-[#27425C] md:text-[36px]">
                  เริ่มกิจวัตรครบเซ็ต — ส่วนลดสำหรับสมาชิกใหม่
                </h2>
                <p className="mt-3 max-w-[55ch] text-[14px] text-[#5C5147]">
                  เลือกซื้อเป็นชุด Hair + Probiotic + Serum
                  รับ Goal Quiz ส่วนตัว และส่วนลดเริ่มต้น 12% ตลอด 3 เดือนแรก
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <button className="rounded-full bg-[#27425C] px-7 py-3.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(39,66,92,0.25)]">
                  ดูชุดเริ่มต้น
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
