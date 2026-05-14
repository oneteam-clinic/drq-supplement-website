import { useMemo, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { products, productCategories } from "@/data/products";

type CategoryId = (typeof productCategories)[number]["id"];

export default function ProductsPage() {
  const [active, setActive] = useState<CategoryId>("all");

  const filtered = useMemo(() => {
    if (active === "all") return products;
    return products.filter((p) => p.category === active);
  }, [active]);

  return (
    <>
      <section className="border-b border-silver-200 bg-bone-50">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Products"
            title="ทั้งหมดของ Dr.Q — แต่ละชิ้นต้องมีเหตุผลที่อยู่ในพอร์ตนี้"
            body="พอร์ตของ Dr.Q ออกแบบให้ทำงานเป็นระบบ แต่ละผลิตภัณฑ์ตอบเป้าหมายเฉพาะ และมี mechanism map ของตัวเอง"
          />
        </div>
      </section>

      <section className="container-page py-12">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-silver-200 pb-6">
          <div className="flex flex-wrap gap-2">
            {productCategories.map((cat) => {
              const isActive = cat.id === active;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  className={[
                    "rounded-full px-4 py-2 text-sm transition",
                    isActive
                      ? "bg-ink-900 text-bone-50"
                      : "border border-silver-200 bg-white text-ink-700 hover:border-ink-900/30",
                  ].join(" ")}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs uppercase tracking-widerish text-silver-400 tabular-nums">
            {filtered.length.toString().padStart(2, "0")} / {products.length.toString().padStart(2, "0")} items
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-sm text-silver-500">
            ยังไม่มีผลิตภัณฑ์ในหมวดนี้
          </p>
        )}
      </section>

      <CTASection
        eyebrow="Pre-purchase"
        title="ไม่แน่ใจว่าจะเริ่มจากผลิตภัณฑ์ไหน?"
        body="เริ่มจากดูสถาปัตยกรรมหลักฐาน — เพื่อให้เข้าใจว่า Dr.Q ตัดสินใจใส่หรือไม่ใส่สารใดด้วยเหตุผลอะไร"
        primary={{ label: "ดู Evidence Architecture", to: "/evidence" }}
        secondary={{ label: "อ่านหลักการแบรนด์", to: "/about" }}
      />
    </>
  );
}
