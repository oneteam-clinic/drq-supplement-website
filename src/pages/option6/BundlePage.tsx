import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Sparkles, ShieldCheck, Star, Sun, Moon } from "lucide-react";
import { products as allProducts } from "@/data/products";
import { useCart, formatTHB, priceFromString } from "@/components/option6/CartContext";
import SectionHeading from "@/components/option6/SectionHeading";

const BUNDLE_SLUGS = ["probiotic", "hair-vitamin", "advanced-hair-serum"];
const BUNDLE_DISCOUNT = 0.12;

export default function Option6BundlePage() {
  const navigate = useNavigate();
  const { addBundle } = useCart();

  const bundleProducts = BUNDLE_SLUGS.map((s) =>
    allProducts.find((p) => p.slug === s)!,
  );
  const fullPrice = bundleProducts.reduce(
    (sum, p) => sum + priceFromString(p.price),
    0,
  );
  const bundlePrice = Math.round(fullPrice * (1 - BUNDLE_DISCOUNT));
  const savings = fullPrice - bundlePrice;

  function handleAdd() {
    addBundle(BUNDLE_SLUGS);
    navigate("/option6/cart");
  }

  return (
    <div className="bg-[#FBF9F4]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#3A6EA5]/25 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/35 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-16 md:py-20">
          <Link
            to="/option6/products"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0F1B30]"
          >
            <ArrowLeft size={14} />
            สินค้า
          </Link>

          <div className="mt-8 grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <span className="eyebrow">Routine Bundle · save 12%</span>
              <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.05] tracking-tightish text-balance text-[#0F1B30] md:text-[60px]">
                Daily Routine Bundle
              </h1>
              <p className="mt-5 max-w-[55ch] text-[16px] leading-relaxed text-[#5C5147]">
                สูตรที่เราออกแบบให้ทำงานคู่กันใน 1 วัน — เริ่มเช้าด้วย Probiotic,
                ตามด้วย Hair Vitamin, ปิดวันด้วย Advanced Hair Serum รับส่วนลด 12% ทันที
              </p>

              <ul className="mt-6 space-y-2 text-[14px] text-[#0F1B30]">
                {[
                  "ครบ 3 mechanism layer ใน 1 ชุด: gut · hair · scalp",
                  "ใช้ทุกวันได้ระยะยาว — dose ทุกตัวอยู่ใน effective-dose",
                  "ส่งฟรีทุกออเดอร์ของชุด Routine",
                  "Goal Quiz ฟรี — ปรับสูตรให้ตรงกับเป้าหมาย",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#3A6EA5]" />
                    {line}
                  </li>
                ))}
              </ul>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FBF9F4] px-4 py-2 text-[12px] text-[#5C5147]">
                <Star size={13} className="text-[#D8B66B]" fill="currentColor" />
                <span>
                  <strong className="text-[#0F1B30]">4.8/5</strong> · 1,200+ รีวิว
                  ทั่วทั้ง routine
                </span>
              </div>
            </div>

            {/* Pricing card */}
            <aside className="relative overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-[#E5EFF8] to-[#F2EDE3] p-2 shadow-[0_30px_80px_rgba(15,27,48,0.18)]">
              <div className="rounded-[22px] bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#0F1B30] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-white">
                    Bundle · Save 12%
                  </span>
                  <Sparkles size={18} className="text-[#3A6EA5]" />
                </div>

                <div className="mt-7 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] text-[#5C5147]">
                      ราคารวมแยกซื้อ
                    </span>
                    <span className="text-[15px] text-[#5C5147] line-through">
                      {formatTHB(fullPrice)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] text-[#5C5147]">ส่วนลด</span>
                    <span className="text-[15px] font-medium text-[#3A6EA5]">
                      −{formatTHB(savings)}
                    </span>
                  </div>
                  <div className="flex items-end justify-between border-t border-[#0F1B30]/10 pt-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widerish text-[#A0958B]">
                        ราคา bundle
                      </div>
                      <div className="font-display text-[40px] font-semibold leading-none tracking-tightish text-[#0F1B30]">
                        {formatTHB(bundlePrice)}
                      </div>
                    </div>
                    <div className="rounded-full bg-[#FBF9F4] px-3 py-1 text-[11px] font-medium text-[#0F1B30]">
                      ฟรี · ส่ง
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F1B30] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)] transition hover:bg-[#1B2F50]"
                >
                  เริ่ม Routine ครบเซ็ต
                  <ArrowRight size={15} />
                </button>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#0F1B30]/8 pt-4 text-[10px] text-[#5C5147]">
                  <div className="flex flex-col items-center gap-1 text-center">
                    <ShieldCheck size={13} className="text-[#5A8A6B]" />
                    Effective dose
                  </div>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <Sparkles size={13} className="text-[#3A6EA5]" />
                    ครบ routine
                  </div>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <Star size={13} className="text-[#D8B66B]" />
                    Save 12%
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bundle items */}
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <SectionHeading
            eyebrow="In this bundle"
            title="3 สูตร · ทำงานคู่กันใน 1 วัน"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {bundleProducts.map((p, i) => (
              <article
                key={p.slug}
                className="rounded-3xl border border-[#0F1B30]/8 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FBF9F4] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#0F1B30]">
                    Step {i + 1}
                  </span>
                  <span className="text-[11px] uppercase tracking-widerish text-[#A0958B]">
                    {p.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[18px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
                  {p.name}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {p.shortPositioning}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#0F1B30]/8 pt-4">
                  <div className="font-display text-[16px] font-semibold tracking-tightish text-[#0F1B30]">
                    {p.price}
                  </div>
                  <Link
                    to={`/option6/products/${p.slug}`}
                    className="text-[12px] font-medium text-[#3A6EA5] underline-offset-4 hover:underline"
                  >
                    ดูรายละเอียด
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Daily flow */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <SectionHeading
            eyebrow="Daily Flow"
            title="ใช้คู่กันใน 1 วัน"
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                Icon: Sun,
                t: "07:00 · เช้า",
                p: "Probiotic",
                d: "ก่อนอาหารเช้า — ปล่อยตัวยาที่ลำไส้",
              },
              {
                Icon: Sparkles,
                t: "08:30 · หลังอาหาร",
                p: "Hair Vitamin",
                d: "หลังอาหารเช้า 1 มื้อ — สนับสนุนวงจรเส้นผม",
              },
              {
                Icon: Moon,
                t: "21:00 · ก่อนนอน",
                p: "Advanced Hair Serum",
                d: "Topical ที่หนังศีรษะ — ทำงานขณะพักผ่อน",
              },
            ].map(({ Icon, t, p, d }) => (
              <div
                key={t}
                className="rounded-3xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-[0_2px_12px_rgba(15,27,48,0.06)]">
                  <Icon size={18} className="text-[#0F1B30]" />
                </div>
                <div className="mt-4 text-[11px] font-medium uppercase tracking-widerish text-[#A0958B]">
                  {t}
                </div>
                <div className="mt-1 font-display text-[16px] font-semibold tracking-tightish text-[#0F1B30]">
                  {p}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {d}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)]"
            >
              เริ่ม Routine ครบเซ็ต — {formatTHB(bundlePrice)}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
