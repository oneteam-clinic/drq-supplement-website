import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/option7/SectionHeading";
import { getOption7Products } from "@/data/option7-overrides";

interface Row {
  name: string;
  mechanism: string;
  evidence: "Strong" | "Moderate";
  dosePolicy: string;
  productSlug: string;
  productName: string;
}

const safeIngredientsBySlug: Record<
  string,
  Array<Omit<Row, "productSlug" | "productName">>
> = {
  "hair-vitamin": [
    {
      name: "Apple Polyphenol 400 mg",
      mechanism: "Antioxidant support",
      evidence: "Moderate",
      dosePolicy: "Safe-dose",
    },
    {
      name: "Albion® Z-Life™ Zinc Bisglycinate 15 mg",
      mechanism: "Mineral cofactor support",
      evidence: "Strong",
      dosePolicy: "Thai FDA RDI",
    },
    {
      name: "Biotin 900 mcg",
      mechanism: "Keratin nutrition support",
      evidence: "Moderate",
      dosePolicy: "Thai FDA RDI",
    },
  ],
  "advanced-hair-serum": [
    {
      name: "Redensyl®",
      mechanism: "Scalp care",
      evidence: "Moderate",
      dosePolicy: "No % active shown",
    },
    {
      name: "Procapil®",
      mechanism: "Follicle environment support",
      evidence: "Moderate",
      dosePolicy: "No % active shown",
    },
    {
      name: "with Baicapil",
      mechanism: "Hair anchoring support",
      evidence: "Moderate",
      dosePolicy: "No % active shown",
    },
    {
      name: "Copper Tripeptide-1",
      mechanism: "Scalp care",
      evidence: "Moderate",
      dosePolicy: "Cosmetic-use level",
    },
  ],
  probiotic: [
    {
      name: "Capsugel® DRcaps® by Lonza",
      mechanism: "Delayed-release concept",
      evidence: "Strong",
      dosePolicy: "Capsule technology",
    },
    {
      name: "14 strains",
      mechanism: "Microbiome balance support",
      evidence: "Strong",
      dosePolicy: "Daily use",
    },
    {
      name: "XOS 300 mg + GOS 50 mg",
      mechanism: "Selective feeding",
      evidence: "Strong",
      dosePolicy: "Safe-dose",
    },
  ],
};

function aggregate(): Row[] {
  return getOption7Products().flatMap((p) =>
    (safeIngredientsBySlug[p.slug] ?? []).map((row) => ({
      ...row,
      productSlug: p.slug,
      productName: p.fullName,
    })),
  );
}

export default function Option7IngredientsPage() {
  const rows = aggregate();

  return (
    <div className="bg-white text-[#0C1B33]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-16 md:py-20">
          <div>
            <SectionHeading
              eyebrow="Ingredient Encyclopedia"
              title={
                <>
                  ดู ingredient ที่
                  <br />
                  Dr.Q+ ใช้ทั้งหมด
                </>
              }
              subtitle="แต่ละสารระบุ mechanism, ระดับหลักฐาน, dose policy และบทบาทในสูตร — ไม่ใช่แค่ ‘ใส่ลงไปแล้ว’"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA]">
        <div className="mx-auto w-full max-w-[1320px] px-6 py-12">
          <div className="overflow-hidden rounded-sm border border-[#E5EAF0] bg-white">
            <div className="hidden grid-cols-[2fr_2fr_1fr_1fr_1.5fr_auto] gap-3 border-b border-[#E5EAF0] bg-[#0C1B33] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white md:grid">
              <div>Ingredient</div>
              <div>Mechanism</div>
              <div>Evidence</div>
              <div>Dose</div>
              <div>Found in</div>
              <div className="text-right">View</div>
            </div>
            <ul>
              {rows.map((r, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-2 border-b border-[#E5EAF0] px-5 py-4 text-[13px] last:border-b-0 md:grid-cols-[2fr_2fr_1fr_1fr_1.5fr_auto] md:gap-3"
                >
                  <div className="font-medium text-[#0C1B33]">{r.name}</div>
                  <div className="text-[#4A5567]">{r.mechanism}</div>
                  <div>
                    <span
                      className={[
                        "inline-block rounded-sm px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.04em]",
                        r.evidence === "Strong"
                          ? "bg-[#0C1B33] text-white"
                          : r.evidence === "Moderate"
                          ? "bg-[#4A78A8] text-white"
                          : "bg-[#E5EAF0] text-[#0C1B33]",
                      ].join(" ")}
                    >
                      {r.evidence}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-semibold text-[#4A5567]">
                    {r.dosePolicy}
                  </div>
                  <Link
                    to={`/option7/products/${r.productSlug}`}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0C1B33] hover:text-[#4A78A8]"
                  >
                    {r.productName}
                  </Link>
                  <div className="flex items-center justify-end">
                    <Link
                      to={`/option7/products/${r.productSlug}`}
                      className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#4A78A8]"
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
