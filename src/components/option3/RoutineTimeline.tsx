import { Sun, Moon, Coffee } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  time: string;
  title: string;
  body: string;
  product: string;
  badge?: string;
}

const steps: Step[] = [
  {
    icon: Sun,
    time: "07:00",
    title: "เริ่มเช้าด้วยสมดุลลำไส้",
    body: "DRcaps ปล่อยตัวยาเฉพาะที่ลำไส้ — ทานก่อนอาหารเช้าให้ได้ผลสม่ำเสมอ",
    product: "Dr.Q Probiotic",
    badge: "DAILY · 30s",
  },
  {
    icon: Coffee,
    time: "08:30",
    title: "เสริมจากภายในให้เส้นผม",
    body: "Hair Vitamin หลังอาหาร 1 มื้อ — สนับสนุนวงจรการเติบโตของเส้นผมจากภายใน",
    product: "Dr.Q Hair Vitamin",
    badge: "DAILY · 30s",
  },
  {
    icon: Moon,
    time: "21:00",
    title: "ปิดวันด้วยการดูแลที่ scalp",
    body: "Advanced Hair Serum ก่อนนอน — Triple Complex ทำงานขณะที่หนังศีรษะพักผ่อน",
    product: "Dr.Q Advanced Hair Serum",
    badge: "PM · 60s",
  },
];

export default function RoutineTimeline() {
  return (
    <div className="relative">
      <div className="absolute left-[28px] top-3 hidden h-[calc(100%-1rem)] w-px bg-[#EDE6DA] md:block" />
      <ul className="space-y-4">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <li
              key={i}
              className="grid grid-cols-1 gap-4 md:grid-cols-[56px_1fr_auto] md:items-center"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_2px_12px_rgba(39,66,92,0.1)]">
                <Icon size={20} className="text-[#27425C]" />
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-[0_1px_2px_rgba(39,66,92,0.04),0_8px_24px_rgba(39,66,92,0.06)]">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                    {step.time}
                  </span>
                  {step.badge && (
                    <span className="rounded-full bg-[#F2EDE3] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#27425C]">
                      {step.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 text-[16px] font-semibold text-[#27425C]">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#5C5147]">
                  {step.body}
                </p>
              </div>

              <div className="hidden rounded-full border border-[#27425C]/15 bg-white px-4 py-2 text-[12px] font-medium text-[#27425C] md:inline-flex">
                {step.product}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
