interface Props {
  title: string;
  signature?: string;
  role?: string;
  body: string;
  noteRef?: string;
}

export default function ClinicalNote({
  title,
  signature = "Dr.Q Formulation Team",
  role = "Clinical Lead",
  body,
  noteRef = "DR-Q · NOTE 01/24",
}: Props) {
  return (
    <article className="relative overflow-hidden rounded-sm border border-[#1E5A6B]/20 bg-[#FBF7EF] p-8 shadow-[0_2px_0_rgba(14,30,54,0.04)]">
      <div className="absolute right-6 top-6 select-none font-serif text-[80px] leading-none text-[#1E5A6B]/10">
        “
      </div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-[#1E5A6B]">
        Doctor’s Formulation Note
      </div>
      <h3 className="mt-3 font-serif text-2xl leading-tight text-[#0E1E36] md:text-[28px]">
        {title}
      </h3>
      <p className="mt-5 max-w-[60ch] text-[14px] leading-[1.85] text-slate-700">
        {body}
      </p>

      <div className="mt-7 flex items-end justify-between border-t border-dashed border-slate-300 pt-5">
        <div>
          <div className="font-serif text-lg italic text-[#1E5A6B]">
            ~ {signature}
          </div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
            {role}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Reference
          </div>
          <div className="font-mono text-[11px] text-slate-600">{noteRef}</div>
        </div>
      </div>
    </article>
  );
}
