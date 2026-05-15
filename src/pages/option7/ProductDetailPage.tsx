import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import {
  getOption7ProductBySlug,
  option7Disclaimer,
} from "@/data/option7-overrides";
import SectionHeading from "@/components/option7/SectionHeading";

export default function Option7ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getOption7ProductBySlug(slug) : undefined;

  // Block fake SKUs that aren't in the active formulary
  if (!product) {
    return (
      <div className="bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-24 text-center">
          <p className="text-[14px] font-medium text-[#4A5567]">
            ไม่พบผลิตภัณฑ์ที่คุณค้นหา หรือสูตรนี้ยังไม่อยู่ใน active formulary
          </p>
          <Link
            to="/option7/products"
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#0C1B33] px-6 py-3 text-[12.5px] font-semibold text-white"
          >
            <ArrowLeft size={14} />
            กลับไปยัง catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#0C1B33]">
      {/* HERO */}
      <section
        className="relative overflow-hidden border-b border-[#E5EAF0]"
        style={{
          background: `linear-gradient(to bottom right, ${product.pastelColor}, #FFFFFF 60%)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C8D3E0 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-6 py-12">
          <Link
            to="/option7/products"
            className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#4A5567]"
          >
            <ArrowLeft size={14} />
            Catalogue
          </Link>

          <div className="mt-8 grid gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div
                className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.06em]"
                style={{ color: product.accentColor }}
              >
                <span
                  className="px-1.5 py-[2px] text-white"
                  style={{ backgroundColor: "#0C1B33", borderLeft: `3px solid ${product.accentColor}` }}
                >
                  {product.brandLabel}
                </span>
                <span className="text-[#0C1B33]">
                  {product.notification.type === "cosmetic"
                    ? "Cosmetic"
                    : "Food Supplement"}
                </span>
              </div>
              <h1 className="mt-5 text-[36px] font-extrabold leading-[1.0] tracking-[-0.025em] text-[#0C1B33] sm:text-[46px] md:text-[60px]">
                {product.displayNameTH}
              </h1>
              <p className="mt-4 text-[15px] font-semibold leading-[1.5] text-[#4A78A8] md:text-[17px]">
                {product.taglineTH}
              </p>
              <p className="mt-5 max-w-[60ch] text-[15px] font-medium leading-[1.7] text-[#4A5567] md:text-[16px]">
                {product.longPositioning}
              </p>

              {/* Hero ingredient chips */}
              <div className="mt-7">
                <div className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
                  Hero ingredient
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.heroIngredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-sm border border-[#E5EAF0] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#0C1B33]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core mechanism */}
              <div className="mt-6">
                <div className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
                  Mechanism
                </div>
                <div className="mt-2 text-[14px] font-semibold leading-[1.65] text-[#0C1B33]">
                  {product.coreMechanisms.join(" · ")}
                </div>
              </div>
            </div>

            {/* Spec card */}
            <aside className="rounded-sm border border-[#E5EAF0] bg-white">
              <div className="flex items-center justify-between border-b border-[#E5EAF0] bg-[#0C1B33] px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white">
                <span className="flex items-center gap-2">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: product.accentColor }}
                  />
                  Specimen Sheet
                </span>
                <span style={{ color: product.accentColor }}>
                  {product.brandLabel}
                </span>
              </div>
              <div className="p-6">
                {/* TFDA */}
                <div className="border-b border-[#E5EAF0] pb-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
                    {product.notification.type === "cosmetic"
                      ? "เลขจดแจ้ง"
                      : "เลขสารบบอาหาร"}
                  </div>
                  <div className="mt-1 font-mono text-[16px] font-bold text-[#0C1B33]">
                    {product.notification.number}
                  </div>
                  {product.notification.issued && (
                    <div className="mt-1 text-[12px] font-medium text-[#4A5567]">
                      {product.notification.issued}
                    </div>
                  )}
                </div>

                {/* Use */}
                <div className="mt-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#97A0AD]">
                    วิธีใช้
                  </div>
                  <div className="mt-1 text-[13.5px] font-semibold leading-[1.55] text-[#0C1B33]">
                    {product.howToUse}
                  </div>
                  <div className="mt-1.5 text-[12.5px] font-medium text-[#4A5567]">
                    {product.duration} · ผลลัพธ์ขึ้นกับแต่ละบุคคล
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0C1B33] py-3 text-[12.5px] font-semibold text-white transition hover:bg-[#1B2F50]"
                >
                  สอบถาม / สั่งซื้อ
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>

                <div className="mt-5 border-t border-[#E5EAF0] pt-4 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                  GMP · Made in Thailand
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-b border-[#E5EAF0] bg-[#0C1B33] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-10">
          <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-10">
            <ShieldCheck size={32} className="text-[#E53935]" />
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
                คำเตือนตาม อย.
              </div>
              <p className="mt-3 max-w-[78ch] text-[14px] font-medium leading-[1.7] text-slate-300">
                {option7Disclaimer}
              </p>
              {product.slug === "advanced-hair-serum" && (
                <p className="mt-2 max-w-[78ch] text-[12.5px] font-medium leading-[1.7] text-slate-400">
                  ห้ามใช้ในเด็กอายุต่ำกว่า 3 ปี · หยุดใช้ถ้ามีอาการคัน แสบ
                  แดง และปรึกษาแพทย์
                </p>
              )}
              {product.slug === "hair-vitamin" && (
                <p className="mt-2 max-w-[78ch] text-[12.5px] font-medium leading-[1.7] text-slate-400">
                  Biotin ในปริมาณสูงอาจรบกวนการตรวจเลือดบางประเภท · TSH ·
                  Troponin · แจ้งแพทย์ก่อนตรวจเลือด
                </p>
              )}
              {product.slug === "probiotic" && (
                <p className="mt-2 max-w-[78ch] text-[12.5px] font-medium leading-[1.7] text-slate-400">
                  เว้นระยะอย่างน้อย 2 ชั่วโมงห่างจากยาปฏิชีวนะ ·
                  ปรึกษาแพทย์ก่อนใช้ในผู้มีโรคประจำตัว / ภูมิคุ้มกันบกพร่อง /
                  ตั้งครรภ์ / เด็ก
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA back */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <SectionHeading
            eyebrow="In-and-Out System"
            title="3 ผลิตภัณฑ์ออกแบบเป็นระบบเดียว"
            subtitle="ANNU-Plus ดูแลภายใน · Hair Serum ดูแลภายนอก · BioCaps ดูแลสมดุลลำไส้"
          />
          <div className="mt-8">
            <Link
              to="/option7/products"
              className="inline-flex items-center gap-2 rounded-sm bg-[#0C1B33] px-7 py-3.5 text-[13.5px] font-semibold text-white"
            >
              ดูสินค้าทั้งหมด
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
