import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getOption7Products } from "@/data/option7-overrides";

const axes: Record<string, { label: string; subtitle: string; role: string }> = {
  "hair-vitamin": {
    label: "ภายใน",
    subtitle: "Inner",
    role: "วิตามินบำรุงผม 5 ชั้น — ดูแลเส้นผมจากภายใน",
  },
  "advanced-hair-serum": {
    label: "ภายนอก",
    subtitle: "Outer",
    role: "เซรั่มเปปไทด์ — ดูแลรากผมและหนังศีรษะจากภายนอก",
  },
  probiotic: {
    label: "สมดุลลำไส้",
    subtitle: "Gut",
    role: "Synbiotic 14 strains — ดูแลสมดุลจุลินทรีย์ในลำไส้",
  },
};

export default function Option7InAndOutSystem() {
  const products = getOption7Products();

  return (
    <div className="rounded-lg border border-[#E5EAF0] bg-white">
      <div className="grid grid-cols-1 divide-y divide-[#E5EAF0] md:grid-cols-3 md:divide-x md:divide-y-0">
        {products.map((p, i) => {
          const axis = axes[p.slug];
          return (
            <Link
              key={p.slug}
              to={`/option7/products/${p.slug}`}
              className="group relative flex flex-col p-7 transition hover:bg-[#F6F8FA] md:p-9"
            >
              {/* Step number */}
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[12.5px] font-extrabold text-white"
                  style={{ backgroundColor: p.accentColor }}
                >
                  0{i + 1}
                </span>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                    {axis.subtitle}
                  </div>
                  <div className="text-[18px] font-extrabold leading-[1.1] tracking-[-0.015em] text-[#0C1B33]">
                    {axis.label}
                  </div>
                </div>
              </div>

              {/* SKU label */}
              <div
                className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.06em]"
                style={{ color: p.accentColor }}
              >
                {p.brandLabel}
              </div>
              <div className="mt-1 text-[15px] font-bold leading-[1.2] tracking-[-0.01em] text-[#0C1B33]">
                {p.displayNameTH}
              </div>

              {/* Role description */}
              <p className="mt-3 text-[13px] font-medium leading-[1.6] text-[#4A5567]">
                {axis.role}
              </p>

              {/* Footer link */}
              <div className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0C1B33] transition group-hover:gap-2">
                ดูสูตรนี้
                <ArrowRight size={13} strokeWidth={2.5} />
              </div>

              {/* Right arrow connector (md+) */}
              {i < products.length - 1 && (
                <div
                  className="absolute -right-2 top-1/2 hidden -translate-y-1/2 md:block"
                  aria-hidden
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="7" fill="white" stroke="#E5EAF0" />
                    <path
                      d="M6 4 L10 8 L6 12"
                      stroke="#0C1B33"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
