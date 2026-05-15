import SectionHeading from "@/components/option7/SectionHeading";
import ProductCard from "@/components/option7/ProductCard";
import { getOption7Products } from "@/data/option7-overrides";

export default function Option7ProductsPage() {
  const products = getOption7Products();

  return (
    <div className="bg-white text-[#0C1B33]">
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
        <div className="relative mx-auto w-full max-w-[1320px] px-6 py-16 md:py-20">
          <div>
            <SectionHeading
              eyebrow="Active Formulary"
              title={
                <>
                  3 ผลิตภัณฑ์ของ Dr.Q
                  <span className="text-[#E53935]">+</span>
                  <br />
                  ออกแบบเป็นระบบเดียวกัน
                </>
              }
              subtitle="In-and-Out Hair Care System — ภายใน · ภายนอก · สมดุลลำไส้ · ทุกสูตรอิงกลไก สารสำคัญ และ safe-dose policy"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
