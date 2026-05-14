import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Check,
} from "lucide-react";
import { products as allProducts } from "@/data/products";
import { useCart } from "@/components/option6/CartContext";

interface Option {
  value: string;
  label: string;
  hint?: string;
}

interface Step {
  id: string;
  title: string;
  subtitle?: string;
  options: Option[];
}

const steps: Step[] = [
  {
    id: "goal",
    title: "เป้าหมายหลักของคุณคืออะไร?",
    subtitle: "เลือก 1 อย่างที่อยากดูแลก่อน",
    options: [
      { value: "hair", label: "เส้นผม / scalp", hint: "หนา, ร่วง, ผมบาง" },
      { value: "gut", label: "สมดุลระบบทางเดินอาหาร", hint: "ลำไส้, ระบบขับถ่าย" },
      { value: "skin", label: "ผิวพรรณ / collagen", hint: "ความชุ่มชื้น, ความกระจ่างใส" },
      { value: "immune", label: "ภูมิคุ้มกันรายวัน", hint: "ดูแลจากภายใน" },
    ],
  },
  {
    id: "urgency",
    title: "ตอนนี้สถานการณ์เป็นยังไง?",
    options: [
      { value: "explore", label: "แค่อยากลองเริ่มต้นดู", hint: "ยังไม่ใช้อะไร" },
      { value: "want", label: "เริ่มสังเกตการเปลี่ยนแปลง", hint: "อยากเสริมจากภายใน" },
      { value: "active", label: "ดูแลอยู่ + อยากผลที่ดีขึ้น", hint: "ใช้บางอย่างอยู่แล้ว" },
    ],
  },
  {
    id: "current",
    title: "ตอนนี้ใช้อะไรอยู่บ้าง?",
    options: [
      { value: "none", label: "ยังไม่ได้ใช้อะไร" },
      { value: "topical", label: "ใช้แค่ topical (เซรั่ม / ครีม)" },
      { value: "supplement", label: "ใช้อาหารเสริมบางตัว" },
      { value: "both", label: "ใช้ทั้งสองอย่าง" },
    ],
  },
  {
    id: "lifestyle",
    title: "ช่วงเวลาที่สะดวกใช้เป็นประจำ?",
    subtitle: "เลือกช่วงที่คุณจะลืมยากที่สุด",
    options: [
      { value: "am", label: "ตอนเช้า · พร้อมกาแฟ/อาหารเช้า" },
      { value: "pm", label: "ก่อนนอน · ส่วนของ self-care" },
      { value: "mixed", label: "ทั้งเช้าและเย็น OK ทั้งคู่" },
    ],
  },
  {
    id: "budget",
    title: "งบที่สบายใจต่อเดือน?",
    subtitle: "ใช้เพื่อแนะนำ option ที่เหมาะ — ไม่มี option ที่ลด dose",
    options: [
      { value: "low", label: "≤ ฿1,300 / เดือน", hint: "เริ่ม 1 สูตร" },
      { value: "mid", label: "฿1,300 – 2,500 / เดือน", hint: "1-2 สูตร" },
      { value: "high", label: "> ฿2,500 / เดือน", hint: "ครบ routine" },
    ],
  },
];

interface Recommendation {
  primarySlugs: string[];
  bundle: boolean;
  rationale: string;
}

function recommend(answers: Record<string, string>): Recommendation {
  const goal = answers.goal;
  const budget = answers.budget;
  const lifestyle = answers.lifestyle;

  const allSlugs = ["hair-vitamin", "probiotic", "advanced-hair-serum"];
  const wantBundle = budget === "high";

  if (wantBundle) {
    return {
      primarySlugs: allSlugs,
      bundle: true,
      rationale:
        "งบนี้เหมาะกับ Routine bundle ครบเซ็ต — รับส่วนลด 12% และครบทั้ง pathway gut · hair · scalp",
    };
  }

  if (goal === "hair") {
    if (budget === "mid")
      return {
        primarySlugs: ["hair-vitamin", "advanced-hair-serum"],
        bundle: false,
        rationale:
          "ดูแลเส้นผมจาก 2 ทาง: ภายใน (Hair Vitamin) + เฉพาะที่ scalp (Advanced Hair Serum)",
      };
    return {
      primarySlugs:
        lifestyle === "pm" ? ["advanced-hair-serum"] : ["hair-vitamin"],
      bundle: false,
      rationale:
        lifestyle === "pm"
          ? "เน้นช่วงก่อนนอน — Advanced Hair Serum ทำงานขณะหนังศีรษะพักผ่อน"
          : "เริ่มจากภายใน — Hair Vitamin สนับสนุนวงจรเส้นผมแบบ baseline",
    };
  }
  if (goal === "gut") {
    if (budget === "mid")
      return {
        primarySlugs: ["probiotic", "hair-vitamin"],
        bundle: false,
        rationale:
          "เริ่มจาก Probiotic (สมดุลลำไส้) + Hair Vitamin ดูแล baseline จากภายใน",
      };
    return {
      primarySlugs: ["probiotic"],
      bundle: false,
      rationale:
        "Probiotic + DRcaps — สายพันธุ์ดีถึงลำไส้, prebiotic ที่จำเพาะ",
    };
  }

  // default: skin/immune (no SKU yet) → suggest probiotic + hair
  if (budget === "mid") {
    return {
      primarySlugs: ["probiotic", "hair-vitamin"],
      bundle: false,
      rationale:
        "ดูแล baseline ของระบบ — Probiotic (gut) + Hair Vitamin (vitality)",
    };
  }
  return {
    primarySlugs: ["probiotic"],
    bundle: false,
    rationale:
      "เริ่มจาก Probiotic — สมดุลลำไส้คือ baseline ของหลายระบบในร่างกาย",
  };
}

export default function Option6GoalQuizPage() {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();
  const { addBundle, add } = useCart();

  const step = steps[stepIdx];
  const progress = useMemo(
    () => Math.round(((stepIdx + (showResult ? 1 : 0)) / steps.length) * 100),
    [stepIdx, showResult],
  );

  function pickOption(value: string) {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
    if (stepIdx < steps.length - 1) {
      setTimeout(() => setStepIdx(stepIdx + 1), 200);
    } else {
      setTimeout(() => setShowResult(true), 200);
    }
  }

  function reset() {
    setStepIdx(0);
    setAnswers({});
    setShowResult(false);
  }

  if (showResult) {
    const rec = recommend(answers);
    const recProducts = rec.primarySlugs
      .map((s) => allProducts.find((p) => p.slug === s))
      .filter(Boolean) as typeof allProducts;

    function handleAdd() {
      if (rec.bundle) {
        addBundle(rec.primarySlugs);
      } else {
        for (const s of rec.primarySlugs) add(s, 1);
      }
      navigate("/option6/cart");
    }

    return (
      <div className="bg-[#FBF9F4]">
        <section className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#3A6EA5]/25 to-transparent blur-3xl" />
          <div className="relative mx-auto w-full max-w-[1100px] px-6 py-16 md:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/10 bg-white/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widerish text-[#3A6EA5] backdrop-blur">
              <Sparkles size={12} />
              สูตรที่เหมาะกับคุณ
            </div>
            <h1 className="mt-5 font-display text-[36px] font-semibold leading-[1.05] tracking-tightish text-balance text-[#0F1B30] md:text-[52px]">
              นี่คือ Routine ที่เราแนะนำให้คุณ
            </h1>
            <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-[#5C5147] md:text-[16px]">
              {rec.rationale}
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto w-full max-w-[1100px] px-6 py-12">
            <div className="grid gap-5 md:grid-cols-3">
              {recProducts.map((p, i) => (
                <article
                  key={p.slug}
                  className="rounded-3xl border border-[#0F1B30]/8 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FBF9F4] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#0F1B30]">
                      เลือกที่ {i + 1}
                    </span>
                    <span className="text-[11px] uppercase tracking-widerish text-[#A0958B]">
                      {p.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                    {p.shortPositioning}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[12px] text-[#0F1B30]">
                    {p.coreMechanisms.slice(0, 2).map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <Check size={13} className="text-[#3A6EA5]" />
                        {m}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-[#0F1B30]/8 pt-4">
                    <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30]">
                      {p.price}
                    </div>
                    <Link
                      to={`/option6/products/${p.slug}`}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3A6EA5]"
                    >
                      ดูรายละเอียด
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)]"
              >
                {rec.bundle ? "เพิ่ม bundle ลงตะกร้า" : "เพิ่มทั้งหมดลงตะกร้า"}
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white px-7 py-3.5 text-[14px] font-medium text-[#0F1B30]"
              >
                ทำ Quiz ใหม่
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F4]">
      {/* Progress bar */}
      <div className="sticky top-[68px] z-30 border-b border-[#0F1B30]/8 bg-[#FBF9F4]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1100px] items-center gap-4 px-6 py-3">
          <Link
            to="/option6"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C5147] hover:text-[#0F1B30]"
          >
            <ArrowLeft size={13} />
            ออก
          </Link>
          <div className="flex-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0F1B30]/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3A6EA5] to-[#1F4677] transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#5C5147]">
            {stepIdx + 1} / {steps.length}
          </span>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#3A6EA5]/20 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-32 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/30 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-[760px] px-6 py-16 md:py-20">
          <span className="eyebrow">Goal Quiz · {stepIdx + 1}/{steps.length}</span>
          <h1 className="mt-4 font-display text-[32px] font-semibold leading-[1.1] tracking-tightish text-balance text-[#0F1B30] md:text-[44px]">
            {step.title}
          </h1>
          {step.subtitle && (
            <p className="mt-3 text-[14px] leading-relaxed text-[#5C5147] md:text-[15px]">
              {step.subtitle}
            </p>
          )}

          <div className="mt-10 grid gap-3">
            {step.options.map((opt) => {
              const selected = answers[step.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => pickOption(opt.value)}
                  className={[
                    "group flex items-center justify-between gap-4 rounded-3xl border bg-white px-6 py-5 text-left transition",
                    selected
                      ? "border-[#0F1B30] shadow-[0_2px_4px_rgba(15,27,48,0.06),0_12px_30px_rgba(15,27,48,0.10)]"
                      : "border-[#0F1B30]/8 hover:border-[#3A6EA5]/40",
                  ].join(" ")}
                >
                  <div className="min-w-0">
                    <div className="font-display text-[16px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
                      {opt.label}
                    </div>
                    {opt.hint && (
                      <div className="mt-1 text-[12px] text-[#5C5147]">
                        {opt.hint}
                      </div>
                    )}
                  </div>
                  <span
                    className={[
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition",
                      selected
                        ? "bg-[#0F1B30] text-white"
                        : "border border-[#0F1B30]/15 text-[#0F1B30] group-hover:border-[#3A6EA5]/40 group-hover:text-[#3A6EA5]",
                    ].join(" ")}
                  >
                    <ArrowRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>

          {stepIdx > 0 && (
            <button
              type="button"
              onClick={() => setStepIdx(stepIdx - 1)}
              className="mt-8 inline-flex items-center gap-2 text-[12px] font-medium text-[#5C5147] hover:text-[#0F1B30]"
            >
              <ArrowLeft size={13} />
              กลับขั้นที่แล้ว
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
