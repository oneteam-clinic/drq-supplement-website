import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/option7/SectionHeading";
import IngredientPhilosophy from "@/components/option7/IngredientPhilosophy";
import EvidencePyramid from "@/components/option7/EvidencePyramid";
import TrustBadges from "@/components/option7/TrustBadges";

export default function Option7AboutPage() {
  return (
    <div className="bg-white text-[#0C1B33]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E5EAF0] bg-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C8D3E0 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-16 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#4A78A8]/12 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1320px] px-6 py-16 md:py-24">
          <div>
            <SectionHeading
              eyebrow="Studio · Doctrine · System"
              title={
                <>
                  Dr.Q+ ไม่ใช่ลำดับสินค้า —
                  <br />
                  เราเป็น formulation system
                </>
              }
              subtitle="ตั้งแต่การเลือก ingredient จนถึง dose policy จนถึง label — ทุกอย่างของ Dr.Q+ ทำงานเป็นระบบเดียวกัน เราออกแบบทั้ง portfolio บน doctrine เดียว ไม่ใช่ปล่อย SKU ใหม่ตามที่ตลาดต้องการ"
            />
          </div>
          <div className="mt-10">
            <TrustBadges />
          </div>
        </div>
      </section>

      {/* Doctrine */}
      <section className="border-b border-[#E5EAF0] bg-[#F6F8FA]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-28">
          <SectionHeading
            gold
            eyebrow="Ingredient Philosophy"
            title="หลักการของเรา"
          />
          <div className="mt-12">
            <IngredientPhilosophy />
          </div>
        </div>
      </section>

      {/* Evidence */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Evidence Architecture"
            title="3-layer system"
            subtitle="ไม่ว่าจะเป็นสูตรใดของ Dr.Q+ ทุกสูตรต้องผ่าน 3 layer นี้ก่อนถูกอนุมัติ"
          />
          <div className="mt-12">
            <EvidencePyramid />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0C1B33] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-20">
          <h2 className="max-w-[24ch] text-[32px] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-[48px]">
            พร้อมเริ่มใช้ Dr.Q+?
          </h2>
          <p className="mt-4 max-w-[55ch] text-[14.5px] font-medium leading-[1.65] text-slate-300">
            เลือกสูตรที่ออกแบบตรงกับสิ่งที่คุณอยากดูแล
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/option7/products"
              className="inline-flex items-center gap-2 rounded-sm bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#0C1B33]"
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
