import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  body: string;
  tag?: string;
  hue?: "blue" | "sage" | "warm" | "lilac";
}

const hues = {
  blue: { from: "from-[#E5EFF8]", to: "to-[#F5F8FB]", chip: "bg-[#3A6EA5]" },
  sage: { from: "from-[#E6EFE8]", to: "to-[#F5F7F2]", chip: "bg-[#5A8A6B]" },
  warm: { from: "from-[#F5EFE6]", to: "to-[#FBF6EE]", chip: "bg-[#D8B66B]" },
  lilac: { from: "from-[#EDE6F2]", to: "to-[#F6F0F8]", chip: "bg-[#7A6BA0]" },
};

export default function Option6GoalTile({
  icon: Icon,
  title,
  body,
  tag,
  hue = "blue",
}: Props) {
  const c = hues[hue];
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-[#0F1B30]/8 bg-gradient-to-br ${c.from} ${c.to} p-6 transition hover:-translate-y-0.5`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${c.chip} text-white shadow-sm`}
        >
          <Icon size={18} />
        </div>
        {tag && (
          <span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#0F1B30]">
            {tag}
          </span>
        )}
      </div>
      <h3 className="mt-5 font-display text-[18px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
        {title}
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">{body}</p>
      <div className="mt-5 inline-flex items-center gap-1 text-[12px] font-medium text-[#0F1B30] transition group-hover:gap-2">
        ดูสินค้า <ArrowUpRight size={14} />
      </div>
    </article>
  );
}
