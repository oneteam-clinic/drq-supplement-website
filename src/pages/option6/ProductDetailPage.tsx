import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Check,
  Sparkles,
  Shield,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";
import SectionHeading from "@/components/option6/SectionHeading";
import BlogCard from "@/components/option6/BlogCard";
import ReviewsSection from "@/components/option6/ReviewsSection";
import StickyCartBar from "@/components/option6/StickyCartBar";
import { getBlogPostsForProduct } from "@/data/blog";
import { getReviewStats } from "@/data/reviews";
import { useCart } from "@/components/option6/CartContext";
import { categoryAccent } from "@/components/option6/categoryColors";

export default function Option6ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { add } = useCart();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(false);
  const stats = product ? getReviewStats(product.slug) : { count: 0, avg: 0 };

  function handleAddToCart() {
    if (!product) return;
    add(product.slug);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  function handleBuyNow() {
    if (!product) return;
    add(product.slug);
    navigate("/option6/cart");
  }

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
        <p className="text-[#0F1B30]">ไม่พบสินค้า</p>
        <Link to="/option6/products" className="mt-4 inline-block text-[#3A6EA5] underline">
          ← กลับไปหน้าสินค้า
        </Link>
      </div>
    );
  }

  const relatedPosts = getBlogPostsForProduct(product.slug);
  const accent = categoryAccent[product.category];

  return (
    <div className="bg-[#FBF9F4]">
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${accent.bgFrom} via-white to-[#FBF9F4]`}>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-12">
          <Link
            to="/option6/products"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0F1B30]"
          >
            <ArrowLeft size={14} />
            สินค้าทั้งหมด
          </Link>

          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-white/60 blur-2xl" />
                <div className="relative flex h-[420px] w-[340px] items-center justify-center rounded-[36px] border border-white bg-white/70 shadow-[0_30px_80px_rgba(15,27,48,0.16)]">
                  <svg viewBox="0 0 240 320" className="h-[80%]" aria-hidden>
                    <defs>
                      <linearGradient id="bottle6-detail" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor={accent.pastel} />
                      </linearGradient>
                    </defs>
                    <rect x="78" y="14" width="84" height="34" rx="8" fill="#0F1B30" />
                    <rect x="92" y="48" width="56" height="14" rx="3" fill={accent.ink} />
                    <rect
                      x="56"
                      y="62"
                      width="128"
                      height="232"
                      rx="22"
                      fill="url(#bottle6-detail)"
                      stroke={accent.ink}
                      strokeOpacity="0.3"
                    />
                    <text
                      x="120"
                      y="170"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="700"
                      fontSize="28"
                      fill="#0F1B30"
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
                      fill="#0F1B30"
                      opacity="0.55"
                      letterSpacing="3"
                    >
                      {product.category.toUpperCase()}
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widerish ${accent.chip}`}
                >
                  {accent.label} · {product.badge ?? "Smart Pick"}
                </span>
                <div className="flex items-center gap-1 text-[#D8B66B]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={i < Math.round(stats.avg) ? "currentColor" : "none"}
                    />
                  ))}
                  {stats.count > 0 && (
                    <span className="ml-1 text-[12px] text-[#5C5147]">
                      {stats.avg} ({stats.count} รีวิว)
                    </span>
                  )}
                </div>
              </div>
              <h1 className="mt-4 font-display text-[32px] font-semibold leading-[1.1] tracking-tightish text-balance text-[#0F1B30] sm:text-[38px] md:text-[52px]">
                {product.name}
              </h1>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#5C5147]">
                {product.shortPositioning}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-[12px] text-[#0F1B30] sm:grid-cols-3">
                {product.coreMechanisms.slice(0, 3).map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2 rounded-2xl border border-[#0F1B30]/10 bg-white px-3 py-2"
                  >
                    <Check size={13} style={{ color: accent.ink }} />
                    {m}
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-[24px] border border-[#0F1B30]/10 bg-white p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-widerish text-[#A0958B]">
                      ราคาเริ่มต้น
                    </div>
                    <div className="font-display text-[30px] font-semibold tracking-tightish text-[#0F1B30]">
                      {product.price}
                    </div>
                    <div className="text-[12px] text-[#5C5147]">
                      {product.servingFormat}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={[
                        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-medium transition",
                        justAdded
                          ? "bg-[#E6EFE8] text-[#2E5A3F]"
                          : "bg-[#0F1B30] text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)] hover:bg-[#1B2F50]",
                      ].join(" ")}
                    >
                      {justAdded ? (
                        <>
                          <Check size={13} />
                          เพิ่มแล้ว
                        </>
                      ) : (
                        <>
                          เพิ่มลงตะกร้า
                          <ArrowRight size={13} />
                        </>
                      )}
                    </button>
                    <Link
                      to="/option6/bundle"
                      className="rounded-full border border-[#0F1B30]/15 px-4 py-1.5 text-[11px] text-[#0F1B30] hover:border-[#0F1B30]/30"
                    >
                      ซื้อพร้อมเซ็ต save 12%
                    </Link>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#0F1B30]/8 pt-4 text-[11px] text-[#5C5147]">
                  <div className="flex items-center gap-1.5">
                    <Shield size={12} className="text-[#5A8A6B]" />
                    Effective dose
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-[#3A6EA5]" />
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
            <SectionHeading
              eyebrow="เหมาะกับใคร"
              title="สูตรนี้ออกแบบสำหรับคุณ ถ้า…"
              align="center"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {product.whoIsThisFor.map((line, i) => (
                <div
                  key={i}
                  className="rounded-3xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F1B30] text-[14px] font-semibold text-white">
                    0{i + 1}
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#0F1B30]">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Routine */}
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <SectionHeading
            eyebrow="วิธีใช้"
            title="ใช้เมื่อไหร่ดีที่สุด"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { Icon: Sun, t: "เช้า · 07:00", d: "หลังตื่น ก่อนอาหาร 30 นาที" },
              { Icon: Sparkles, t: "ทุกวัน", d: "1 มื้อ ใช้ต่อเนื่อง 8–12 สัปดาห์" },
              { Icon: Moon, t: "ระยะยาว", d: "ปลอดภัยสำหรับการใช้ระยะยาว" },
            ].map(({ Icon, t, d }) => (
              <div
                key={t}
                className="rounded-3xl border border-[#0F1B30]/8 bg-white p-7"
              >
                <Icon size={20} className="text-[#0F1B30]" />
                <div className="mt-4 font-display text-[14px] font-semibold tracking-tightish text-[#0F1B30]">
                  {t}
                </div>
                <p className="mt-1 text-[13px] text-[#5C5147]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <SectionHeading
            eyebrow="ส่วนผสมหลัก"
            title="ทุกตัว มีเหตุผลให้อยู่ในสูตร"
          />
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {product.ingredientTable.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-4"
              >
                <div className="rounded-full bg-white px-2.5 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#0F1B30]">
                  {row.evidence}
                </div>
                <div>
                  <div className="font-display text-[14px] font-semibold tracking-tightish text-[#0F1B30]">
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

      {/* Reviews */}
      <ReviewsSection productSlug={product.slug} />

      {/* Research notes for this product */}
      {relatedPosts.length > 0 && (
        <section className="bg-[#FBF9F4]">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
            <div className="flex items-end justify-between gap-8">
              <SectionHeading
                eyebrow="Research Notes"
                title={
                  <>
                    งานวิจัยที่อยู่
                    <br />
                    เบื้องหลังสูตรนี้
                  </>
                }
              />
              <Link
                to="/option6/blog"
                className="hidden rounded-full border border-[#0F1B30]/15 bg-white px-5 py-2.5 text-[12px] font-medium text-[#0F1B30] md:inline-flex"
              >
                <BookOpen size={14} className="mr-1.5" />
                ดูทั้งหมด
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {relatedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {product.faq && (
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
            <SectionHeading eyebrow="คำถามที่พบบ่อย" title="คำตอบสำหรับสิ่งที่คุณสงสัย" />
            <div className="mt-8 space-y-3">
              {product.faq.map(({ q, a }, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-[15px] font-semibold tracking-tightish text-[#0F1B30]">
                    {q}
                    <span className="text-[20px] text-[#3A6EA5] transition group-open:rotate-45">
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
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F1B30] to-[#1F4677] p-10 text-center text-white md:p-14">
            <h2 className="font-display text-[28px] font-semibold leading-tight tracking-tightish text-balance md:text-[40px]">
              พร้อมเริ่มกิจวัตรใหม่?
            </h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-[14px] text-white/80">
              ส่งฟรีออเดอร์แรก · มี Goal Quiz ฟรีให้คุณก่อนเลือก
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleBuyNow}
                className="rounded-full bg-white px-7 py-3 text-[13px] font-semibold text-[#0F1B30]"
              >
                เพิ่มลงตะกร้า — {product.price}
              </button>
              <Link
                to="/option6/products"
                className="rounded-full border border-white/40 px-7 py-3 text-[13px] font-semibold text-white"
              >
                ดูสินค้าอื่น
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky cart bar (mobile) */}
      <StickyCartBar product={product} />
    </div>
  );
}
