import { useState } from "react";
import { Star, ShieldCheck, ThumbsUp } from "lucide-react";
import { getReviewsForProduct, getReviewStats } from "@/data/reviews";
import SectionHeading from "@/components/option6/SectionHeading";

interface Props {
  productSlug: string;
}

export default function Option6ReviewsSection({ productSlug }: Props) {
  const reviews = getReviewsForProduct(productSlug);
  const stats = getReviewStats(productSlug);
  const [expanded, setExpanded] = useState(false);

  if (reviews.length === 0) return null;

  const visible = expanded ? reviews : reviews.slice(0, 3);

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
        <SectionHeading
          eyebrow="Customer Reviews"
          title={`รีวิวจากผู้ใช้จริง — ${stats.count} รายการ`}
        />

        <div className="mt-10 grid gap-8 md:grid-cols-[280px_1fr]">
          {/* Mobile compact stats — chip on top */}
          <div className="rounded-3xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-5 md:hidden">
            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-[36px] font-semibold tracking-tightish text-[#0F1B30]">
                  {stats.avg}
                </span>
                <span className="text-[13px] text-[#5C5147]">/ 5</span>
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-[#D8B66B]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      fill={i < Math.round(stats.avg) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <div className="mt-0.5 text-[11px] text-[#5C5147]">
                  จาก {stats.count} รีวิว · verified
                </div>
              </div>
            </div>
          </div>

          {/* Desktop stats sidebar */}
          <aside className="hidden md:sticky md:top-24 md:block md:self-start">
            <div className="rounded-3xl border border-[#0F1B30]/8 bg-[#FBF9F4] p-6">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[42px] font-semibold tracking-tightish text-[#0F1B30]">
                  {stats.avg}
                </span>
                <span className="text-[14px] text-[#5C5147]">/ 5</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[#D8B66B]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.round(stats.avg) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <div className="mt-1 text-[12px] text-[#5C5147]">
                จาก {stats.count} รีวิว
              </div>

              <div className="mt-5 space-y-2">
                {[5, 4, 3, 2, 1].map((star, idx) => (
                  <div key={star} className="flex items-center gap-2">
                    <span className="w-3 text-[11px] text-[#5C5147]">
                      {star}
                    </span>
                    <Star size={11} className="text-[#D8B66B]" fill="currentColor" />
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-[#3A6EA5]"
                        style={{ width: `${stats.distribution[idx]}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-mono text-[10px] tabular-nums text-[#5C5147]">
                      {stats.distribution[idx]}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[#0F1B30]/8 pt-4 text-[11px] text-[#5C5147]">
                <ShieldCheck size={13} className="text-[#5A8A6B]" />
                ทุกรีวิวเป็นรีวิวจากการซื้อจริง (verified)
              </div>
            </div>
          </aside>

          {/* Reviews list */}
          <div className="space-y-4">
            {visible.map((r, i) => (
              <article
                key={i}
                className="rounded-3xl border border-[#0F1B30]/8 bg-white p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0F1B30] to-[#3A6EA5] text-[14px] font-semibold text-white">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-[14px] font-semibold tracking-tightish text-[#0F1B30]">
                          {r.name}
                        </span>
                        {r.age && (
                          <span className="text-[11px] text-[#5C5147]">
                            · {r.age}
                          </span>
                        )}
                        {r.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6EFE8] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widerish text-[#2E5A3F]">
                            <ShieldCheck size={9} />
                            verified
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#5C5147]">
                        <span>
                          {new Date(r.date).toLocaleDateString("th-TH", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        {r.useDuration && (
                          <>
                            <span>·</span>
                            <span>ใช้มา {r.useDuration}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#D8B66B]">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={12}
                        fill={j < r.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                </div>

                <h4 className="mt-4 font-display text-[15px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
                  {r.title}
                </h4>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {r.body}
                </p>

                <div className="mt-4 flex items-center gap-3 border-t border-[#0F1B30]/6 pt-3 text-[11px] text-[#5C5147]">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 transition hover:text-[#0F1B30]"
                  >
                    <ThumbsUp size={12} />
                    เป็นประโยชน์
                  </button>
                </div>
              </article>
            ))}

            {!expanded && reviews.length > 3 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="w-full rounded-3xl border border-dashed border-[#0F1B30]/20 bg-white py-4 text-[13px] font-medium text-[#0F1B30] transition hover:border-[#0F1B30]/40"
              >
                ดูรีวิวทั้งหมดอีก {reviews.length - 3} รายการ
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
