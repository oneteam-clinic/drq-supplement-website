import { Stethoscope, FlaskConical, ShieldCheck, BadgeMinus } from "lucide-react";

const badges = [
  { Icon: Stethoscope, label: "Doctor-formulated" },
  { Icon: FlaskConical, label: "Evidence-based" },
  { Icon: ShieldCheck, label: "Safe-dose policy" },
  { Icon: BadgeMinus, label: "No megadose marketing" },
];

export default function Option7TrustBadges() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[#E5EAF0] bg-[#E5EAF0] sm:grid-cols-4">
      {badges.map(({ Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-2.5 bg-white px-4 py-3.5 text-[12.5px] font-bold text-[#0C1B33]"
        >
          <Icon size={16} strokeWidth={2.2} className="shrink-0 text-[#4A78A8]" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
