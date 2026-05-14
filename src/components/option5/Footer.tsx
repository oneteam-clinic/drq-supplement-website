export default function Option5Footer() {
  return (
    <footer className="border-t border-[#0F1B30]/10 bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1B30] to-[#3A6EA5] text-white">
                <span className="text-[16px] font-semibold tracking-tight">Q</span>
              </div>
              <div>
                <div className="text-[18px] font-semibold tracking-tight text-[#0F1B30]">
                  Dr.Q Supplement
                </div>
                <div className="text-[10px] tracking-[0.18em] text-[#5A6478]">
                  PRECISION · EVIDENCE · TRUST
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[44ch] text-[13px] leading-relaxed text-[#5A6478]">
              อาหารเสริมและเซรั่มที่ออกแบบรอบกลไกชีวภาพจริง — ใช้สารสำคัญในระดับ
              effective-dose ตามที่งานวิจัยใช้ ผลิตในมาตรฐานเดียวกับโรงงานเภสัช
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["GMP", "ISO 22000", "HALAL"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-[#0F1B30]/12 bg-[#F5F8FB] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0F1B30]"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6478]">
              ผลิตภัณฑ์
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#0F1B30]">
              <li>Hair Vitamin</li>
              <li>Probiotic</li>
              <li>Advanced Hair Serum</li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6478]">
              เรียนรู้เพิ่ม
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#0F1B30]">
              <li>หลักการแบรนด์</li>
              <li>Research &amp; Articles</li>
              <li>Mechanism Index</li>
              <li>Dose Policy</li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6478]">
              ติดต่อ
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-[#0F1B30]">
              <li>care@drq.studio</li>
              <li>Bangkok, Thailand</li>
              <li>Mon–Fri · 09:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#0F1B30]/10 pt-6 text-[12px] text-[#5A6478] md:flex-row md:items-center">
          <span>© Dr.Q Supplement · Edition 01 · 2024</span>
          <span>อาหารเสริมและเครื่องสำอาง · ไม่ใช่ยา</span>
        </div>
      </div>
    </footer>
  );
}
