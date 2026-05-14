import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Star,
  Check,
  BookOpen,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";
import SectionHeading from "@/components/option5/SectionHeading";
import BlogCard from "@/components/option5/BlogCard";
import { getBlogPostsForProduct } from "@/data/blog";

export default function Option5ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
        <p className="text-[#0F1B30]">ไม่พบผลิตภัณฑ์</p>
        <Link to="/option5/products" className="mt-4 inline-block text-[#3A6EA5] underline">
          ← กลับไปหน้าผลิตภัณฑ์
        </Link>
      </div>
    );
  }

  const relatedPosts = getBlogPostsForProduct(product.slug);

  const accentBg =
    product.category === "Hair"
      ? "from-[#E8EFF8]"
      : product.category === "Gut"
      ? "from-[#E8F0EC]"
      : "from-[#F0EAF4]";

  return (
    <div className="bg-[#FAFAF7] text-[#0F1B30]">
      {/* HERO — split with soft gradient */}
      <section
        className={`relative overflow-hidden bg-gradient-to-br ${accentBg} via-white to-[#FAFAF7]`}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 py-12 md:py-16">
          <Link
            to="/option5/products"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#5A6478]"
          >
            <ArrowLeft size={14} />
            ผลิตภัณฑ์
          </Link>

          <div className="mt-8 grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-center">
            {/* Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-white/60 blur-2xl" />
                <div className="relative flex h-[460px] w-[360px] items-center justify-center rounded-[36px] border border-white bg-white/70 shadow-[0_30px_80px_rgba(15,27,48,0.14)]">
                  <svg viewBox="0 0 240 320" className="h-[80%]" aria-hidden>
                    <defs>
                      <linearGradient id="bottle5" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#E8EFF8" />
                      </linearGradient>
                    </defs>
                    <rect x="78" y="14" width="84" height="34" rx="8" fill="#0F1B30" />
                    <rect x="92" y="48" width="56" height="14" rx="3" fill="#3A6EA5" />
                    <rect
                      x="56"
                      y="62"
                      width="128"
                      height="232"
                      rx="22"
                      fill="url(#bottle5)"
                      stroke="#3A6EA5"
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

            {/* Right info */}
            <div>
              <div className="flex items-center gap-2">
                {product.badge && (
                  <span className="rounded-full bg-[#0F1B30] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {product.badge}
                  </span>
                )}
                <div className="flex items-center gap-1 text-[#D8B66B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                  <span className="ml-1 text-[12px] text-[#5A6478]">
                    4.8 (1,243)
                  </span>
                </div>
              </div>
              <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-tight text-[#0F1B30] md:text-[56px]">
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#5A6478]">
                {product.shortPositioning}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.coreMechanisms.slice(0, 3).map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2 rounded-2xl border border-[#0F1B30]/10 bg-white px-3 py-2 text-[12px] text-[#0F1B30]"
                  >
                    <Check size={13} className="shrink-0 text-[#3A6EA5]" />
                    {m}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-[#0F1B30]/10 bg-white p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#5A6478]">
                      ราคา
                    </div>
                    <div className="text-[34px] font-semibold tracking-tight text-[#0F1B30]">
                      {product.price}
                    </div>
                    <div className="text-[12px] text-[#5A6478]">
                      {product.servingFormat}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-6 py-3 text-[13px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.18)] transition hover:bg-[#1B2F50]">
                      เพิ่มลงตะกร้า
                      <ArrowRight size={14} />
                    </button>
                    <button className="rounded-full border border-[#0F1B30]/15 bg-white px-4 py-1.5 text-[11px] text-[#0F1B30]">
                      ซื้อพร้อมเซ็ต
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#0F1B30]/8 pt-4 text-[11px] text-[#5A6478]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-[#3A6EA5]" />
                    Effective dose
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-[#D8B66B]" />
                    1,200+ รีวิว
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#3A6EA5]" />
                    GMP/ISO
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
          <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
            <SectionHeading
              eyebrow="Indications"
              title={
                <>
                  สูตรนี้ออกแบบ
                  <br />
                  <span className="text-[#3A6EA5]">สำหรับคุณ ถ้า…</span>
                </>
              }
            />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {product.whoIsThisFor.map((line, i) => (
                <li
                  key={i}
                  className="rounded-3xl border border-[#0F1B30]/10 bg-[#FAFAF7] p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F1B30] text-[14px] font-semibold text-white">
                    0{i + 1}
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#0F1B30]">
                    {line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Ingredient evidence table */}
      <section className="bg-[#FAFAF7]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <SectionHeading
            eyebrow="Ingredient Evidence"
            title={
              <>
                ทุกตัว
                <br />
                <span className="text-[#3A6EA5]">มีเหตุผลให้อยู่</span>
              </>
            }
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#0F1B30]/10 bg-white">
            <div className="hidden grid-cols-[2fr_2fr_0.8fr_1fr_1fr] gap-4 border-b border-[#0F1B30]/10 bg-[#FAFAF7] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A6478] md:grid">
              <div>Ingredient</div>
              <div>Mechanism</div>
              <div>Evidence</div>
              <div>Dose Policy</div>
              <div>Role</div>
            </div>
            <ul className="divide-y divide-[#0F1B30]/8">
              {product.ingredientTable.map((row, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-2 px-6 py-5 text-[13px] md:grid-cols-[2fr_2fr_0.8fr_1fr_1fr] md:gap-4"
                >
                  <div className="font-semibold text-[#0F1B30]">{row.name}</div>
                  <div className="text-[#5A6478]">{row.mechanism}</div>
                  <div>
                    <span
                      className={[
                        "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                        row.evidence === "Strong"
                          ? "bg-[#E8F0EC] text-[#2E5A3F]"
                          : row.evidence === "Moderate"
                          ? "bg-[#E8EFF8] text-[#1F4677]"
                          : "bg-[#F5F1E8] text-[#6B5938]",
                      ].join(" ")}
                    >
                      {row.evidence}
                    </span>
                  </div>
                  <div className="text-[#5A6478]">{row.dosePolicy}</div>
                  <div className="text-[#5A6478]">{row.perceptionRole}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dose Integrity */}
      <section className="bg-gradient-to-br from-[#0F1B30] to-[#1F4677] text-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            <ShieldCheck size={48} className="text-[#7AA9D8]" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7AA9D8]">
                Dose Integrity
              </div>
              <p className="mt-4 max-w-[68ch] text-[20px] leading-[1.55] md:text-[26px]">
                {product.doseIntegrity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research notes for this product */}
      {relatedPosts.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
            <div className="flex items-end justify-between gap-8">
              <SectionHeading
                eyebrow="Research Notes"
                title={
                  <>
                    งานวิจัยและบันทึก
                    <br />
                    <span className="text-[#3A6EA5]">ที่อยู่เบื้องหลังสูตรนี้</span>
                  </>
                }
              />
              <Link
                to="/option5/blog"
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
        <section className="bg-[#FAFAF7]">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  คำถามที่
                  <br />
                  <span className="text-[#3A6EA5]">ทีม Dr.Q ตอบบ่อย</span>
                </>
              }
            />
            <div className="mt-10 space-y-3">
              {product.faq.map(({ q, a }, i) => (
                <details
                  key={i}
                  className="group rounded-3xl border border-[#0F1B30]/10 bg-white p-6"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-semibold text-[#0F1B30]">
                    <span>
                      <span className="mr-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#3A6EA5]">
                        Q{i + 1}
                      </span>
                      {q}
                    </span>
                    <span className="text-[20px] text-[#3A6EA5] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#5A6478]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F1B30] to-[#1F4677] p-10 text-center text-white md:p-14">
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight md:text-[42px]">
              พร้อมเริ่มใช้ {product.name}?
            </h2>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button className="rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold text-[#0F1B30]">
                เพิ่มลงตะกร้า · {product.price}
              </button>
              <Link
                to="/option5/products"
                className="rounded-full border border-white/40 px-7 py-3.5 text-[13px] font-semibold text-white"
              >
                ดูสินค้าอื่น
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
