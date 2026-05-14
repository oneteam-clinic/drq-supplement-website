interface Props {
  num: string;
  label: string;
  subLabel?: string;
}

export default function SectionHead({ num, label, subLabel }: Props) {
  return (
    <div className="flex items-center justify-between border-b border-[#0F172A]/15 pb-3">
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F172A]">
        <span className="bg-[#0D9488] px-1.5 py-[2px] text-white">§{num}</span>
        <span>{label}</span>
        {subLabel && (
          <>
            <span className="text-[#CBD5E1]">/</span>
            <span className="text-[#64748B]">{subLabel}</span>
          </>
        )}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#94A3B8]">
        Dr.Q · 2024
      </span>
    </div>
  );
}
