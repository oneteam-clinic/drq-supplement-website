import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownUp, Sparkles } from "lucide-react";
import type { Product } from "@/types/product";
import SectionHeading from "@/components/option6/SectionHeading";
import BenefitCard from "@/components/option6/BenefitCard";
import { products, productCategories } from "@/data/products";
import { priceFromString } from "@/components/option6/CartContext";
import { categoryAccent } from "@/components/option6/categoryColors";

type SortKey = "default" | "price-asc" | "price-desc" | "name";

export default function Option6ProductsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("default");

  const filtered = useMemo(() => {
    const base =
      filter === "all"
        ? [...products]
        : products.filter((p) => p.category === filter);

    if (sort === "price-asc")
      base.sort((a, b) => priceFromString(a.price) - priceFromString(b.price));
    if (sort === "price-desc")
      base.sort((a, b) => priceFromString(b.price) - priceFromString(a.price));
    if (sort === "name") base.sort((a, b) => a.name.localeCompare(b.name));

    return base;
  }, [filter, sort]);

  return (
    <div className="bg-[#FBF9F4]">
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#3A6EA5]/25 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-16 md:py-20">
          <SectionHeading
            eyebrow="สินค้าทั้งหมด"
            title={
              <>
                ทุกสูตร ออกแบบ
                <br />
                รอบกลไกจริง
              </>
            }
            subtitle="เลือกตามเป้าหมาย — ทุกสูตรเลือกใช้สาร active ในระดับที่งานวิจัยรองรับ ใช้ทุกวันได้สบายใจ"
          />

          <div className="-mx-1 mt-8 flex flex-wrap gap-2 overflow-x-auto px-1 pb-1 sm:overflow-visible">
            {productCategories.map((c) => {
              const active = filter === c.id;
              const isAll = c.id === "all";
              const accent = isAll
                ? null
                : categoryAccent[c.id as Product["category"]];

              const style: React.CSSProperties = {};
              if (active && accent) {
                style.backgroundColor = accent.pastel;
                style.borderColor = accent.border;
                style.color = accent.ink;
              } else if (active && isAll) {
                style.backgroundColor = "#0F1B30";
                style.borderColor = "#0F1B30";
                style.color = "white";
              }

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  style={style}
                  className={[
                    "shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition",
                    !active &&
                      "border-[#0F1B30]/15 bg-white text-[#0F1B30] hover:border-[#0F1B30]/30",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-12">
          {/* Sort + count bar */}
          <div className="mb-8 flex items-center justify-between border-b border-[#0F1B30]/8 pb-4">
            <div className="text-[13px] text-[#5C5147]">
              แสดง <span className="font-semibold text-[#0F1B30]">{filtered.length}</span> สูตร
            </div>
            <label className="inline-flex items-center gap-2 text-[12px] text-[#5C5147]">
              <ArrowDownUp size={13} />
              เรียงตาม
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-[#0F1B30]/15 bg-white px-3 py-1.5 text-[12px] font-medium text-[#0F1B30] outline-none transition hover:border-[#0F1B30]/30"
              >
                <option value="default">แนะนำ</option>
                <option value="price-asc">ราคา · ต่ำ→สูง</option>
                <option value="price-desc">ราคา · สูง→ต่ำ</option>
                <option value="name">ชื่อ A–Z</option>
              </select>
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <BenefitCard key={p.slug} product={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#0F1B30]/15 bg-white p-12 text-center">
              <p className="text-[14px] text-[#5C5147]">
                ยังไม่มีสินค้าในหมวดนี้ — ลองหมวดอื่น หรือทำ Goal Quiz เพื่อให้เราแนะนำ
              </p>
              <Link
                to="/option6/quiz"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-5 py-2.5 text-[13px] font-medium text-white"
              >
                <Sparkles size={13} />
                ทำ Goal Quiz
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#E5EFF8] via-[#FBF9F4] to-[#F5EFE6] p-10 md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="eyebrow">Routine Bundle</span>
                <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight tracking-tightish text-balance text-[#0F1B30] md:text-[36px]">
                  เริ่มกิจวัตรครบเซ็ต — ส่วนลด 12% สำหรับ routine
                </h2>
                <p className="mt-3 max-w-[55ch] text-[14px] text-[#5C5147]">
                  เลือกซื้อเป็นชุด Probiotic + Hair Vitamin + Serum รับ Goal Quiz
                  ส่วนตัวและส่วนลด 12% ทันที
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <Link
                  to="/option6/bundle"
                  className="rounded-full bg-[#0F1B30] px-7 py-3.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(15,27,48,0.25)]"
                >
                  ดูชุดเริ่มต้น
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
