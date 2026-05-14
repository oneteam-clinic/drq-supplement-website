import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductImage from "@/components/ProductImage";
import IngredientTable from "@/components/IngredientTable";
import MechanismMap from "@/components/MechanismMap";
import CTASection from "@/components/CTASection";
import { getProductBySlug, products } from "@/data/products";

export default function ProductDetailPage() {
  const { slug = "hair-vitamin" } = useParams();
  const product = getProductBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!product) {
    return (
      <section className="container-page py-32 text-center">
        <h1 className="text-2xl font-semibold text-ink-900">ไม่พบผลิตภัณฑ์</h1>
        <p className="mt-3 text-sm text-silver-500">
          ลิงก์อาจไม่ถูกต้อง หรือผลิตภัณฑ์ถูกปรับปรุง
        </p>
        <Link to="/products" className="mt-8 inline-flex btn-ghost">
          <ArrowLeft size={16} /> กลับไปยังรายการผลิตภัณฑ์
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* HERO */}
      <section className="border-b border-silver-200 bg-bone-50">
        <div className="container-page py-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widerish text-silver-500 hover:text-ink-900"
          >
            <ArrowLeft size={14} /> Products
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="card overflow-hidden p-8">
              <ProductImage name={product.name} category={product.category} size="lg" />
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-silver-100 pt-6 text-center">
                {product.coreMechanisms.slice(0, 3).map((m) => (
                  <div key={m}>
                    <p className="text-[10px] uppercase tracking-widerish text-silver-400">
                      Mechanism
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink-900">{m}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{product.category}</span>
                {product.badge && (
                  <span className="chip border-ink-900/20 bg-ink-900 text-bone-50">
                    {product.badge}
                  </span>
                )}
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-[1.1] text-ink-900 sm:text-5xl">
                {product.name}
              </h1>
              <p className="text-base leading-relaxed text-silver-600">
                {product.longPositioning}
              </p>

              <div className="flex flex-wrap items-end justify-between gap-6 border-y border-silver-200 py-6">
                <div>
                  <p className="text-[11px] uppercase tracking-widerish text-silver-400">
                    ราคา
                  </p>
                  <p className="text-3xl font-semibold tabular-nums text-ink-900">
                    {product.price}
                  </p>
                  <p className="mt-1 text-xs text-silver-500">{product.servingFormat}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" className="btn-primary">
                    เพิ่มในตะกร้า
                    <ArrowRight size={16} />
                  </button>
                  <Link to="/evidence" className="btn-ghost">
                    ดูหลักฐานสาร
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {product.coreMechanisms.map((m) => (
                  <div
                    key={m}
                    className="flex items-start gap-3 rounded-xl border border-silver-200 bg-white p-3"
                  >
                    <Sparkles size={16} className="mt-0.5 shrink-0 text-clinic-500" />
                    <p className="text-sm text-ink-900">{m}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="container-page py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
          <SectionHeading
            eyebrow="Who is this for"
            title="ออกแบบสำหรับใคร"
          />
          <ul className="space-y-3">
            {product.whoIsThisFor.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-2xl border border-silver-200 bg-white p-5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-bone-50">
                  <Check size={12} />
                </span>
                <p className="text-sm leading-relaxed text-ink-900">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* KEY MECHANISMS */}
      <section className="bg-bone-100">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Key mechanisms"
            title="ห้ากลไกที่สูตรนี้ออกแบบรอบ"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {product.coreMechanisms.map((m, i) => (
              <article
                key={m}
                className="flex h-full flex-col gap-3 rounded-2xl border border-silver-200 bg-white p-5"
              >
                <span className="num-badge">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-sm font-semibold text-ink-900">{m}</p>
                <p className="text-xs leading-relaxed text-silver-500">
                  Mechanism layer #{i + 1} — สนับสนุนเป้าหมายโดยรวมของสูตร
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENT EVIDENCE */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Ingredient evidence"
          title="ทุกสารในสูตรพร้อมให้ตรวจสอบ"
          body="แต่ละแถวระบุกลไก ระดับหลักฐาน นโยบาย dose และบทบาทต่อภาพลักษณ์แบรนด์"
        />
        <div className="mt-10">
          <IngredientTable ingredients={product.ingredientTable} />
        </div>
      </section>

      {/* DOSE INTEGRITY */}
      <section className="bg-ink-900 text-bone-50">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bone-50/10">
            <ShieldCheck size={28} />
          </div>
          <div className="max-w-prose2">
            <span className="text-[11px] uppercase tracking-widerish text-clinic-300">
              Dose integrity statement
            </span>
            <p className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
              {product.doseIntegrity}
            </p>
          </div>
        </div>
      </section>

      {/* MECHANISM MAP */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Mechanism map"
          title="แผนผังกลไกแบบย่อ"
          body="กลไกถูกออกแบบให้ทำงานเสริมกัน — ไม่ใช่การรวมสารให้ฉลากดูเต็ม"
        />
        <div className="mt-10">
          <MechanismMap nodes={product.mechanismMap} outcome={`Outcome: ${product.shortPositioning}`} />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bone-100">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[1fr_1.5fr] md:items-start">
          <SectionHeading eyebrow="FAQ" title="คำถามที่พบบ่อย" />
          <div className="card divide-y divide-silver-100">
            {product.faq.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="block w-full p-6 text-left"
                >
                  <div className="flex items-start justify-between gap-6">
                    <p className="text-base font-semibold text-ink-900">{item.q}</p>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-silver-500 transition ${isOpen ? "rotate-180" : ""}`}
                    />
                  </div>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-silver-600">
                      {item.a}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Also from Dr.Q"
          title="ผลิตภัณฑ์อื่นในระบบ"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products
            .filter((p) => p.slug !== product.slug)
            .map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="card flex h-full flex-col gap-3 p-6 transition hover:-translate-y-0.5"
              >
                <p className="text-[11px] uppercase tracking-widerish text-clinic-600">
                  {p.category}
                </p>
                <h3 className="text-lg font-semibold text-ink-900">{p.name}</h3>
                <p className="text-sm text-silver-500 line-clamp-2">
                  {p.shortPositioning}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-ink-900">
                  ดูรายละเอียด <ArrowRight size={14} />
                </span>
              </Link>
            ))}
        </div>
      </section>

      <CTASection
        eyebrow="Ready to start"
        title={`เริ่มต้นใช้ ${product.name}`}
        body="หรือเปรียบเทียบกับผลิตภัณฑ์อื่นในระบบ Dr.Q ก่อนตัดสินใจ"
        primary={{ label: "เพิ่มในตะกร้า", to: "#" }}
        secondary={{ label: "ดูผลิตภัณฑ์ทั้งหมด", to: "/products" }}
      />
    </>
  );
}
