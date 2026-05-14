import { Sparkles } from "lucide-react";

export default function Option3Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#FBF9F4] to-[#F2EDE3]">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#27425C] to-[#7AA9D8] text-white">
                <Sparkles size={15} />
              </div>
              <div className="text-[18px] font-semibold text-[#27425C]">
                Dr.Q
              </div>
            </div>
            <p className="mt-4 max-w-[40ch] text-[13px] leading-relaxed text-[#5C5147]">
              Smart daily science สำหรับชีวิตประจำวัน — สูตรที่ออกแบบรอบกลไกจริง
              ใช้ทุกวันได้สบายใจ
            </p>
            <div className="mt-5 flex gap-2">
              {["TikTok", "Instagram", "Line", "Shopee"].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[#27425C]/15 bg-white px-3 py-1 text-[11px] text-[#27425C]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#A0958B]">
              เลือกตามเป้าหมาย
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#27425C]">
              <li>เส้นผม &amp; หนังศีรษะ</li>
              <li>ระบบทางเดินอาหาร</li>
              <li>ภูมิคุ้มกันรายวัน</li>
              <li>ผิว &amp; collagen</li>
            </ul>
          </div>

          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#A0958B]">
              ดูแลคุณ
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#27425C]">
              <li>วิธีเลือกสินค้า</li>
              <li>Goal Quiz</li>
              <li>Routine Builder</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#A0958B]">
              ติดต่อ
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#27425C]">
              <li>hello@drq.daily</li>
              <li>Line @drqdaily</li>
              <li>จันทร์–ศุกร์ · 9:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EDE6DA] pt-6 text-[12px] text-[#A0958B] md:flex-row md:items-center">
          <span>© Dr.Q · ทุกวันให้ลูก่อน</span>
          <span>อาหารเสริมและเครื่องสำอาง · ไม่ใช่ยา · ใช้เป็นประจำได้</span>
        </div>
      </div>
    </footer>
  );
}
