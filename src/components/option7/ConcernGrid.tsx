import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface ActiveConcern {
  thai: string;
  caption: string;
  productLabel: string;
  to: string;
  accent: string;
}

const active: ActiveConcern[] = [
  {
    thai: "ดูแลผมจากภายใน",
    caption: "วิตามินผม 5 ชั้น · 21+ สารอาหาร · 1 แคปซูล/วัน",
    productLabel: "Dr.Q+ ANNU-Plus Hair Vitamin",
    to: "/option7/products/hair-vitamin",
    accent: "#1E5FBC",
  },
  {
    thai: "ดูแลผมจากภายนอก",
    caption: "เซรั่มเปปไทด์ 3 ระบบ · ฉีดเช้า-เย็น",
    productLabel: "Dr.Q+ Advanced Hair Serum",
    to: "/option7/products/advanced-hair-serum",
    accent: "#2BA8B5",
  },
  {
    thai: "สมดุลลำไส้",
    caption: "Synbiotic · DRcaps® · 14 strains · 2 แคปซูล/วัน",
    productLabel: "Dr.Q+ BioCaps Probiotic",
    to: "/option7/products/probiotic",
    accent: "#7DC8E8",
  },
];

const comingSoon = ["ผิวและคอลลาเจน", "ภูมิคุ้มกัน", "การนอน"];

export default function Option7ConcernGrid() {
  return (
    <div className="space-y-6">
      {/* Active 3 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {active.map((c) => (
          <Link
            key={c.thai}
            to={c.to}
            className="group relative flex flex-col rounded-sm border border-[#E5EAF0] bg-white p-6 transition hover:border-[#0C1B33]/40 hover:shadow-[0_2px_4px_rgba(12,27,51,0.04),0_8px_24px_rgba(12,27,51,0.06)]"
          >
            {/* SKU color accent line */}
            <span
              className="absolute left-0 top-0 h-full w-[3px] rounded-l-sm"
              style={{ backgroundColor: c.accent }}
              aria-hidden
            />
            <div className="flex items-start justify-between">
              <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0C1B33]">
                {c.thai}
              </h3>
              <ArrowUpRight
                size={18}
                strokeWidth={2.2}
                className="shrink-0 text-[#97A0AD] transition group-hover:text-[#0C1B33]"
              />
            </div>
            <p className="mt-3 flex-1 text-[13px] font-medium leading-[1.6] text-[#4A5567]">
              {c.caption}
            </p>
            <div className="mt-5 inline-flex items-center gap-1 text-[12px] font-semibold transition group-hover:gap-1.5">
              <span
                className="underline decoration-2 underline-offset-[5px]"
                style={{ color: c.accent, textDecorationColor: c.accent }}
              >
                {c.productLabel}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Coming soon 3 — subtle/disabled */}
      <div>
        <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
          เตรียมตัวเร็ว ๆ นี้
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {comingSoon.map((label) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-sm border border-dashed border-[#E5EAF0] bg-[#F6F8FA] px-5 py-4 text-[14px] font-semibold text-[#97A0AD]"
              aria-disabled="true"
            >
              <span>{label}</span>
              <span className="rounded-sm bg-white px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                Soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
