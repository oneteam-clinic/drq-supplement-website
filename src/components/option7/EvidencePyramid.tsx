/**
 * Evidence Architecture — 4-layer data flow (Phase 1 preview)
 * Real examples from DRQ_FINAL_TEAM_AW_BRIEF_TH (slides 5-15)
 */

interface Layer {
  num: string;
  k: string;
  t: string;
  d: string;
  examples: string[];
}

const layers: Layer[] = [
  {
    num: "01",
    k: "Ingredient",
    t: "สารสำคัญ",
    d: "วัตถุดิบที่ระบุชื่อ form, % active และ source ตรวจสอบได้",
    examples: [
      "Apple Polyphenol 400 mg",
      "Albion® Z-Life™ Zinc Bisglycinate 15 mg",
      "Capsugel® DRcaps® · 14 strains",
      "Redensyl® · Procapil® · with Baicapil",
    ],
  },
  {
    num: "02",
    k: "Mechanism",
    t: "กลไกที่ทำงาน",
    d: "Pathway ที่ ingredient เกี่ยวข้อง · ทุกตัวต้องอธิบายได้",
    examples: [
      "Antioxidant support",
      "Mineral cofactor support",
      "Delayed-release delivery",
      "Scalp environment care",
    ],
  },
  {
    num: "03",
    k: "Safe Dose",
    t: "ขนาดที่ปลอดภัย",
    d: "อยู่ในระดับที่งานวิจัยและ Thai FDA RDI กำหนด · ใช้ต่อเนื่องระยะยาวได้",
    examples: [
      "Biotin 900 mcg (Thai FDA max RDI)",
      "Zinc 15 mg elemental",
      "Vit D3 600 IU",
      "XOS 300 mg + GOS 50 mg",
    ],
  },
  {
    num: "04",
    k: "Everyday Use",
    t: "ใช้ในชีวิตจริง",
    d: "ผลิตภัณฑ์ที่ทานหรือใช้ได้สะดวกในกิจวัตรประจำวัน",
    examples: [
      "1 แคปซูล/วัน · ใช้ต่อเนื่อง 3+ เดือน",
      "ฉีดสเปรย์เช้า-เย็น · 8-12 สัปดาห์",
      "2 แคปซูล/วัน ก่อนอาหาร · 30+ วัน",
      "ผลลัพธ์ขึ้นกับแต่ละบุคคล",
    ],
  },
];

export default function Option7EvidencePyramid() {
  return (
    <div className="overflow-hidden rounded-sm border border-[#E5EAF0] bg-white">
      {/* Header bar */}
      <div className="border-b border-[#E5EAF0] bg-[#0C1B33] px-6 py-3.5">
        <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.06em] text-white">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E53935]" />
            Evidence Architecture
          </span>
          <span className="text-slate-300">4-step data flow</span>
        </div>
      </div>

      <div className="relative p-6 md:p-10">
        {/* Tech grid backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C8D3E0 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <ol className="relative space-y-3">
          {layers.map((layer, i) => (
            <li key={layer.num} className="relative">
              {/* Down arrow connector */}
              {i > 0 && (
                <div
                  className="absolute left-[58px] -top-3 flex h-3 items-center"
                  aria-hidden
                >
                  <svg width="18" height="14" viewBox="0 0 18 14">
                    <path
                      d="M9 1 L9 11 M4 7 L9 12 L14 7"
                      stroke="#4A78A8"
                      strokeWidth="1.6"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}

              <article className="relative grid grid-cols-1 gap-5 rounded-sm border border-[#E5EAF0] bg-white p-5 md:grid-cols-[180px_1fr_1.4fr] md:gap-8 md:p-7">
                <div className="flex md:block">
                  <div className="flex h-[88px] w-[88px] shrink-0 flex-col items-start justify-between rounded-sm border border-[#E5EAF0] bg-gradient-to-br from-[#F3F7FB] to-white p-3 shadow-[0_1px_2px_rgba(12,27,51,0.04)]">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#4A78A8]">
                      Layer
                    </div>
                    <div className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-[#0C1B33] tabular-nums">
                      {layer.num}
                    </div>
                  </div>
                  <div className="ml-4 self-end md:ml-0 md:mt-4">
                    <div className="text-[22px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#0C1B33] md:text-[24px]">
                      {layer.k}
                    </div>
                    <div className="mt-1 text-[12.5px] font-semibold text-[#4A5567]">
                      {layer.t}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                    Definition
                  </div>
                  <p className="mt-2 text-[14px] font-medium leading-[1.7] text-[#4A5567]">
                    {layer.d}
                  </p>
                </div>

                <div>
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#97A0AD]">
                    Examples
                  </div>
                  <ul className="mt-2 space-y-2">
                    {layer.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-center gap-2.5 text-[13px] font-semibold text-[#0C1B33]"
                      >
                        <span
                          className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-sm border border-[#E53935]/40 bg-[#E53935]/10"
                          aria-hidden
                        >
                          <span className="inline-block h-1 w-1 rounded-full bg-[#E53935]" />
                        </span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="relative mt-8 rounded-sm border border-[#E5EAF0] bg-gradient-to-br from-[#F3F7FB] to-white p-5">
          <div className="flex items-start gap-3">
            <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E53935]" />
            <p className="max-w-[72ch] text-[13.5px] font-medium leading-[1.7] text-[#4A5567]">
              ทุกสูตรของ Dr.Q+ ผ่าน 4 layer นี้ก่อนถูกอนุมัติ —
              ถ้าใน layer ใด layer หนึ่งยังไม่ครบ สูตรนั้นจะไม่ออกจากสตูดิโอ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
