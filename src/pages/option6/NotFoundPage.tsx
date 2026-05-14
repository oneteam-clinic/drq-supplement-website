import { Link } from "react-router-dom";
import { ArrowRight, Home, ShoppingBag, BookOpen, Sparkles } from "lucide-react";

export default function Option6NotFoundPage() {
  return (
    <div className="bg-[#FBF9F4]">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#3A6EA5]/25 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/30 to-transparent blur-3xl" />

        <div className="relative mx-auto flex w-full max-w-[860px] flex-col items-center px-6 py-24 text-center md:py-32">
          <div className="font-display text-[120px] font-semibold leading-none tracking-tightish text-[#0F1B30] md:text-[180px]">
            <span className="bg-gradient-to-br from-[#0F1B30] to-[#3A6EA5] bg-clip-text text-transparent">
              404
            </span>
          </div>

          <span className="eyebrow mt-4">Page not found</span>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] tracking-tightish text-balance text-[#0F1B30] md:text-[44px]">
            ดูเหมือนหน้าที่หาไม่อยู่ที่นี่
          </h1>
          <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#5C5147]">
            URL อาจถูกย้าย หรือลิงก์ไม่ถูกต้อง — ลองกลับไปดูหน้าหลัก
            หรือสำรวจหมวดต่อไปนี้
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/option6"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-6 py-3 text-[13px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)]"
            >
              <Home size={14} />
              กลับหน้าแรก
            </Link>
            <Link
              to="/option6/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white px-6 py-3 text-[13px] font-medium text-[#0F1B30]"
            >
              ดูสินค้าทั้งหมด
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="text-center">
            <span className="eyebrow">Popular</span>
            <h2 className="mt-3 font-display text-[24px] font-semibold leading-tight tracking-tightish text-[#0F1B30] md:text-[32px]">
              หรือเริ่มจากที่นี่
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                Icon: ShoppingBag,
                title: "สินค้าทั้งหมด",
                d: "ดูสูตรอาหารเสริมและเซรั่มทั้งหมดของ Dr.Q",
                to: "/option6/products",
              },
              {
                Icon: Sparkles,
                title: "Goal Quiz",
                d: "ตอบ 5 คำถาม เราแนะนำสูตรที่เหมาะกับคุณ",
                to: "/option6/quiz",
              },
              {
                Icon: BookOpen,
                title: "Research & Notes",
                d: "อ่านงานวิจัยและ mechanism note เบื้องหลังสูตร",
                to: "/option6/blog",
              },
            ].map(({ Icon, title, d, to }) => (
              <Link
                key={title}
                to={to}
                className="group rounded-3xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-7 transition hover:-translate-y-0.5 hover:bg-white"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#3A6EA5] shadow-[0_2px_12px_rgba(15,27,48,0.06)]">
                  <Icon size={18} />
                </div>
                <div className="mt-4 font-display text-[18px] font-semibold leading-tight tracking-tightish text-[#0F1B30] transition group-hover:text-[#3A6EA5]">
                  {title}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {d}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-[#3A6EA5] transition group-hover:gap-2">
                  ไปต่อ
                  <ArrowRight size={13} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
