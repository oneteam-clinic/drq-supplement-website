import { option7Disclaimer, getOption7Products } from "@/data/option7-overrides";

const doctrine = [
  "No hype",
  "No trend chasing",
  "No complexity without reason",
  "No megadose marketing",
];

export default function Option7Footer() {
  const products = getOption7Products();

  return (
    <footer className="border-t border-[#E5EAF0] bg-[#0C1B33] text-white">
      {/* Manifesto strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid w-full max-w-[1320px] gap-3 px-6 py-8 sm:grid-cols-2 md:grid-cols-4">
          {doctrine.map((line) => (
            <div
              key={line}
              className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#E53935]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E53935]" />
              {line}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="inline-flex items-baseline text-[24px] font-extrabold leading-none tracking-[-0.025em] text-white">
                Dr.Q<span className="ml-[1px] text-[20px] text-[#E53935]">+</span>
              </span>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
                Supplement
              </span>
            </div>
            <p className="mt-5 max-w-[44ch] text-[13.5px] font-medium leading-[1.7] text-slate-300">
              In-and-Out Hair Care System —
              วิตามินผมจากภายใน · เซรั่มจากภายนอก · โพรไบโอติกสำหรับสมดุลลำไส้
              ทุกสูตรอิงกลไก สารสำคัญ และ safe-dose policy
            </p>
          </div>

          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
              Catalogue
            </div>
            <ul className="mt-4 space-y-2 text-[13.5px] font-medium text-slate-200">
              {products.map((p) => (
                <li key={p.slug}>
                  {p.brandLabel}
                  <span className="ml-2 text-[10.5px] font-mono text-slate-400">
                    {p.notification.number}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
              Science
            </div>
            <ul className="mt-4 space-y-2 text-[13.5px] font-medium text-slate-200">
              <li>Ingredient Index</li>
              <li>Dose Policy</li>
              <li>Evidence Architecture</li>
            </ul>
          </div>

          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
              Studio
            </div>
            <ul className="mt-4 space-y-2 text-[13.5px] font-medium text-slate-200">
              <li>care@drq.studio</li>
              <li>Bangkok, Thailand</li>
              <li>Mon–Fri · 09:00–18:00</li>
            </ul>
          </div>
        </div>

        {/* Mandatory disclaimer */}
        <div className="mt-12 rounded-sm border border-white/10 bg-white/[0.03] p-5">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7DC8E8]">
            คำเตือนตาม อย.
          </div>
          <p className="mt-2 text-[12.5px] font-medium leading-[1.7] text-slate-300">
            {option7Disclaimer}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400 md:flex-row md:items-center">
          <span>© Dr.Q+ · Precision Science Edition · 2026</span>
          <span>GMP · Made in Thailand</span>
        </div>
      </div>
    </footer>
  );
}
