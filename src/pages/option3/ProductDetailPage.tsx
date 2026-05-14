import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Check,
  Sparkles,
  Shield,
  Sun,
  Moon,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";

export default function Option3ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
        <p className="text-[#27425C]">ไม่พบสินค้า</p>
        <Link to="/option3/products" className="mt-4 inline-block text-[#7AA9D8] underline">
          ← กลับไปหน้าสินค้า
        </Link>
      </div>
    );
  }

  const accentBg =
    product.category === "Hair"
      ? "from-[#E5EFF8]"
      : product.category === "Gut"
      ? "from-[#E6EFE8]"
      : "from-[#F0E9F4]";

  return (
    <div className="bg-[#FBF9F4]">
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${accentBg} via-white to-[#FBF9F4]`}>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-12">
          <Link
            to="/option3/products"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#27425C]"
          >
            <ArrowLeft size={14} />
            สินค้าทั้งหมด
          </Link>

          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-white/60 blur-2xl" />
                <div className="relative flex h-[420px] w-[340px] items-center justify-center rounded-[36px] border border-white bg-white/70 shadow-[0_30px_80px_rgba(39,66,92,0.16)]">
                  <svg viewBox="0 0 240 320" className="h-[80%]" aria-hidden>
                    <defs>
                      <linearGradient id="bottle3-detail" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#E5EFF8" />
                      </linearGradient>
                    </defs>
                    <rect x="78" y="14" width="84" height="34" rx="8" fill="#27425C" />
                    <rect x="92" y="48" width="56" height="14" rx="3" fill="#7AA9D8" />
                    <rect
                      x="56"
                      y="62"
                      width="128"
                      height="232"
                      rx="22"
                      fill="url(#bottle3-detail)"
                      stroke="#7AA9D8"
                      strokeOpacity="0.3"
                    />
                    <text
                      x="120"
                      y="170"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="700"
                      fontSize="28"
                      fill="#27425C"
                    >
                      Dr.Q
                    </text>
                    <text
                      x="120"
                      y="194"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="500"
                      fontSize="11"
                      fill="#27425C"
                      opacity="0.6"
                      letterSpacing="3"
                    >
                      {product.category.toUpperCase()}
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#27425C] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  {product.badge ?? "Smart Pick"}
                </span>
                <div className="flex items-center gap-1 text-[#D8B66B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                  <span className="ml-1 text-[12px] text-[#5C5147]">4.8 (1,243)</span>
                </div>
              </div>
              <h1 className="mt-4 text-[40px] font-semibold leading-tight text-[#27425C] md:text-[52px]">
                {product.name}
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5147]">
                {product.shortPositioning}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-[12px] text-[#27425C] sm:grid-cols-3">
                {product.coreMechanisms.slice(0, 3).map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2 rounded-2xl border border-[#27425C]/10 bg-white px-3 py-2"
                  >
                    <Check size={13} className="text-[#7AA9D8]" />
                    {m}
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-[24px] border border-[#27425C]/10 bg-white p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A0958B]">
                      ราคาเริ่มต้น
                    </div>
                    <div className="text-[30px] font-semibold text-[#27425C]">
                      {product.price}
                    </div>
                    <div className="text-[12px] text-[#5C5147]">
                      {product.servingFormat}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button className="inline-flex items-center gap-2 rounded-full bg-[#27425C] px-5 py-2.5 text-[12px] font-medium text-white shadow-[0_4px_18px_rgba(39,66,92,0.25)]">
                      เพิ่มลงตะกร้า
                      <ArrowRight size={13} />
                    </button>
                    <button className="rounded-full border border-[#27425C]/15 px-4 py-1.5 text-[11px] text-[#27425C]">
                      ซื้อพร้อมเซ็ต
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#EDE6DA] pt-4 text-[11px] text-[#5C5147]">
                  <div className="flex items-center gap-1.5">
                    <Shield size={12} className="text-[#A8C5B5]" />
                    Effective dose
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-[#7AA9D8]" />
                    ใช้ระยะยาวได้
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-[#D8B66B]" />
                    1,200+ รีวิว
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who is this for */}
      {product.whoIsThisFor && (
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
            <div className="text-center">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                เหมาะกับใคร
              </div>
              <h2 className="mt-2 text-[28px] font-semibold leading-tight text-[#27425C] md:text-[36px]">
                สูตรนี้ออกแบบสำหรับคุณ ถ้า…
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {product.whoIsThisFor.map((line, i) => (
                <div
                  key={i}
                  className="rounded-3xl border border-[#EDE6DA] bg-[#FBF9F4] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#27425C] text-[14px] font-semibold text-white">
                    0{i + 1}
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#27425C]">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How to use — daily routine */}
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
              วิธีใช้
            </div>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight text-[#27425C] md:text-[36px]">
              ใช้เมื่อไหร่ดีที่สุด
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                Icon: Sun,
                t: "เช้า · 07:00",
                d: "หลังตื่น ก่อนอาหาร 30 นาที",
              },
              {
                Icon: Sparkles,
                t: "ทุกวัน",
                d: "1 มื้อ ใช้ต่อเนื่อง 8–12 สัปดาห์",
              },
              {
                Icon: Moon,
                t: "ระยะยาว",
                d: "ปลอดภัยสำหรับการใช้ระยะยาว",
              },
            ].map(({ Icon, t, d }) => (
              <div
                key={t}
                className="rounded-3xl border border-[#EDE6DA] bg-white p-7"
              >
                <Icon size={20} className="text-[#27425C]" />
                <div className="mt-4 text-[14px] font-semibold text-[#27425C]">
                  {t}
                </div>
                <p className="mt-1 text-[13px] text-[#5C5147]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients chips style */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
            ส่วนผสมหลัก
          </div>
          <h2 className="mt-2 text-[28px] font-semibold leading-tight text-[#27425C] md:text-[36px]">
            ทุกตัว มีเหตุผลให้อยู่ในสูตร
          </h2>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {product.ingredientTable.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-[#EDE6DA] bg-[#FBF9F4] p-4"
              >
                <div className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#27425C]">
                  {row.evidence}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-[#27425C]">
                    {row.name}
                  </div>
                  <div className="mt-1 text-[12px] leading-relaxed text-[#5C5147]">
                    {row.mechanism}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {product.faq && (
        <section className="bg-[#FBF9F4]">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
              คำถามที่พบบ่อย
            </div>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight text-[#27425C] md:text-[36px]">
              คำตอบสำหรับสิ่งที่คุณสงสัย
            </h2>

            <div className="mt-8 space-y-3">
              {product.faq.map(({ q, a }, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-[#EDE6DA] bg-white p-5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-semibold text-[#27425C]">
                    {q}
                    <span className="text-[20px] text-[#7AA9D8] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#5C5147]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#27425C] to-[#3A5C7A] p-10 text-center text-white md:p-14">
            <h2 className="text-[28px] font-semibold leading-tight md:text-[40px]">
              พร้อมเริ่มกิจวัตรใหม่?
            </h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-[14px] text-white/80">
              ส่งฟรีออเดอร์แรก · มี Goal Quiz ฟรีให้คุณก่อนเลือก
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button className="rounded-full bg-white px-7 py-3 text-[13px] font-semibold text-[#27425C]">
                เพิ่มลงตะกร้า — {product.price}
              </button>
              <button className="rounded-full border border-white/40 px-7 py-3 text-[13px] font-semibold text-white">
                ดูสินค้าอื่น
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
