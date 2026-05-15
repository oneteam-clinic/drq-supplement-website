import { Stethoscope, FlaskConical, ShieldCheck, BadgeMinus } from "lucide-react";

const principles = [
  {
    Icon: Stethoscope,
    title: "Doctor-formulated",
    caption:
      "ออกแบบโดยทีมที่อ่านงานวิจัยและเข้าใจกลไก — ไม่ใช่สูตรที่ปล่อยตามกระแส",
  },
  {
    Icon: FlaskConical,
    title: "Research-backed",
    caption:
      "ทุกสารใน ingredient list อ้างกลไกและงานวิจัยที่ตรวจสอบได้",
  },
  {
    Icon: ShieldCheck,
    title: "Safe-dose policy",
    caption:
      "ใช้ขนาดที่งานวิจัยและ Thai FDA RDI กำหนด — ใช้ระยะยาวได้",
  },
  {
    Icon: BadgeMinus,
    title: "No megadose marketing",
    caption:
      "ไม่ใส่ปริมาณสูงเกินจริงเพื่อโชว์ตัวเลขใหญ่บนกล่อง",
  },
];

export default function Option7TrustPrinciples() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {principles.map(({ Icon, title, caption }) => (
        <article
          key={title}
          className="flex flex-col rounded-lg border border-[#E5EAF0] bg-white p-6 transition hover:border-[#0C1B33]/20 hover:shadow-[0_1px_2px_rgba(12,27,51,0.03),0_12px_28px_rgba(12,27,51,0.06)]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#F6F8FA]">
            <Icon size={22} strokeWidth={2.2} className="text-[#4A78A8]" />
          </div>
          <h3 className="mt-5 text-[17px] font-bold leading-[1.15] tracking-[-0.01em] text-[#0C1B33]">
            {title}
          </h3>
          <p className="mt-2.5 text-[13.5px] font-medium leading-[1.65] text-[#4A5567]">
            {caption}
          </p>
        </article>
      ))}
    </div>
  );
}
