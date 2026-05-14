import SectionHead from "@/components/option4/SectionHead";
import DataCard from "@/components/option4/DataCard";
import { products } from "@/data/products";

export default function Option4ProductsPage() {
  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-[#0F172A]/15 bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16 md:py-20">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#64748B]">
            <span>Document · DR-Q/2024 · Catalogue</span>
            <span>Active Formulary · 03 specimens</span>
          </div>
          <h1 className="mt-10 text-[44px] font-semibold leading-[1.05] tracking-tight text-[#0F172A] md:text-[64px]">
            Active Formulary,
            <br />
            <span className="text-[#0D9488]">in full data sheet.</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-[#475569]">
            สามผลิตภัณฑ์ — แต่ละตัวมี mechanism diagram, ingredient audit,
            และ dose policy ที่เปิดให้อ่านตรง ๆ
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <SectionHead num="01" label="Catalogue" subLabel="Open data per specimen" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.map((p, i) => (
              <DataCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#0F172A]/15 bg-white">
        <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-6 py-16 md:grid-cols-3">
          {[
            ["Diagram-first", "ทุกผลิตภัณฑ์เริ่มจาก mechanism diagram ก่อนกำหนดสูตร"],
            ["Audited Dose", "ทุกสาร active ผ่าน effective-dose floor"],
            ["Open Data", "data sheet ระบุระดับหลักฐานต่อ ingredient"],
          ].map(([k, d]) => (
            <div
              key={k}
              className="border-l-2 border-[#0D9488] bg-[#F8FAFC] py-3 pl-5"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
                {k}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#475569]">
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
