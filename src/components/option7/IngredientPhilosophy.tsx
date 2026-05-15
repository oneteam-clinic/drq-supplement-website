/**
 * Brand doctrine — exact 4 tenets from
 *   DRQ_FINAL_TEAM_AW_BRIEF_TH.pptx · slide 2 "Brand Direction · DNA ห้ามหลุด"
 */
interface Tenet {
  k: string;
  en: string;
  th: string;
  d: string;
}

const tenets: Tenet[] = [
  {
    k: "I",
    en: "No hype",
    th: "ไม่ใช่ภาษาขาย",
    d: "เราไม่ใช้คำเคลมแรงเกินจริง · ไม่ใช้คำว่ารักษา ไม่ใช้คำว่าเห็นผลแน่นอน · ทุกบรรทัดบนเว็บและฉลากต้องอธิบายได้ และมีข้อมูลสนับสนุน",
  },
  {
    k: "II",
    en: "No trend-chasing",
    th: "ไม่ใส่สารตามกระแส",
    d: "เราไม่ใส่ ingredient เพราะมันกำลังดัง · เราใส่เพราะมันมีกลไกที่ชัดเจน และมีงานวิจัยรองรับว่า dose ของเราเหมาะกับเป้าหมายของสูตร",
  },
  {
    k: "III",
    en: "No complexity without reason",
    th: "ไม่ซับซ้อนเพื่อโชว์",
    d: "สูตรของเราออกแบบเป็น layer ที่อธิบายได้ — Antioxidant · Mineral · Keratin · Vitamin · Support · ไม่ใช่รวม 30 ตัวเพื่อให้ฉลากดูเต็ม",
  },
  {
    k: "IV",
    en: "No megadose marketing",
    th: "ใช้ dose ตาม อย. ไม่ใช่ฉลาก",
    d: "Biotin 900 mcg ตาม Thai FDA RDI · Zinc 15 mg elemental · เราไม่ใส่ปริมาณเกินเพื่อเขียนตัวเลขใหญ่บนกล่อง · safe สำหรับการใช้ระยะยาว",
  },
];

export default function Option7IngredientPhilosophy() {
  return (
    <div className="overflow-hidden rounded-sm border border-[#E5EAF0] bg-white">
      {/* Header bar */}
      <div className="border-b border-[#E5EAF0] bg-[#F6F8FA] px-6 py-3.5">
        <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.06em]">
          <span className="text-[#0C1B33]">
            <span className="text-[#E53935]">§</span> Brand Doctrine · 4 tenets
          </span>
          <span className="text-[#97A0AD]">DRQ-DOCTRINE / 2026</span>
        </div>
      </div>

      <ol className="grid grid-cols-1 gap-px bg-[#E5EAF0] md:grid-cols-2">
        {tenets.map((t) => (
          <li key={t.k} className="bg-white p-8 md:p-10">
            <div className="flex items-baseline gap-4 border-b border-[#E5EAF0] pb-4">
              <span className="text-[44px] font-extrabold leading-none tracking-[-0.02em] text-[#E53935]">
                {t.k}
              </span>
              <div>
                <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0C1B33] md:text-[23px]">
                  {t.en}
                </h3>
                <div className="mt-1 text-[12.5px] font-semibold text-[#4A78A8]">
                  {t.th}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[55ch] text-[14px] font-medium leading-[1.75] text-[#4A5567]">
              {t.d}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
