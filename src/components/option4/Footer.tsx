import { Plus } from "lucide-react";

export default function Option4Footer() {
  return (
    <footer className="border-t border-[#CBD5E1] bg-[#0F172A] text-white">
      <div className="mx-auto w-full max-w-[1320px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-[#0D9488]">
                <Plus size={18} strokeWidth={2.5} className="text-white" />
              </div>
              <div className="text-[18px] font-semibold">Dr.Q</div>
            </div>
            <p className="mt-4 max-w-[44ch] text-[13px] leading-relaxed text-slate-300">
              Pharma-grade supplement system — เริ่มจาก mechanism diagram
              ผ่าน dose audit ทุกสาร และผลิตในมาตรฐานเดียวกับโรงงานเภสัช
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {["GMP", "ISO 22000", "HALAL"].map((b) => (
                <div
                  key={b}
                  className="flex items-center justify-center border border-white/20 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200"
                >
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5EEAD4]">
              Data Sheet
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
              <li>F-001 · Hair Vitamin</li>
              <li>F-002 · Probiotic</li>
              <li>F-003 · Hair Serum</li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5EEAD4]">
              Documentation
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
              <li>Mechanism Index</li>
              <li>Dose Policy</li>
              <li>Safety Profile</li>
              <li>Stability Data</li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5EEAD4]">
              Studio
            </div>
            <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
              <li>care@drq.studio</li>
              <li>Bangkok, Thailand</li>
              <li>Mon–Fri · 09:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 md:flex-row md:justify-between">
          <span>© Dr.Q Pharma Studio · Edition 01 · 2024</span>
          <span>อาหารเสริมและเครื่องสำอาง · ไม่ใช่ยา · DR-Q/2024/REV-03</span>
        </div>
      </div>
    </footer>
  );
}
