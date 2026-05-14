export default function Option2Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0E1E36] text-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="font-serif text-2xl">
            Dr.<span className="text-[#7BC0CE]">Q</span>
          </div>
          <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-slate-300">
            Clinical Formulation Studio
          </p>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-slate-300">
            ผลิตภัณฑ์อาหารเสริมและเซรั่มที่ออกแบบรอบกลไกชีวภาพ ผ่านมาตรฐาน
            Dose Integrity Pledge
          </p>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#7BC0CE]">
            Formulary
          </div>
          <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
            <li>Hair Vitamin · F-001</li>
            <li>Probiotic · F-002</li>
            <li>Advanced Hair Serum · F-003</li>
          </ul>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#7BC0CE]">
            Resources
          </div>
          <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
            <li>Clinical Rationale</li>
            <li>Dose Integrity Pledge</li>
            <li>Formulation Note</li>
            <li>Mechanism Diagrams</li>
          </ul>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#7BC0CE]">
            Contact
          </div>
          <ul className="mt-4 space-y-2 text-[13px] text-slate-200">
            <li>care@drq-clinical.com</li>
            <li>Bangkok, Thailand</li>
            <li>Mon–Fri · 09:00–18:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.18em] text-slate-400">
          <span>© Dr.Q Clinical · Mockup</span>
          <span>อาหารเสริมและเครื่องสำอาง · ไม่ใช่ยา</span>
        </div>
      </div>
    </footer>
  );
}
