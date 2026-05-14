import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, Sparkles } from "lucide-react";
import { useCart, formatTHB, priceFromString } from "@/components/option6/CartContext";
import { products as allProducts } from "@/data/products";

export default function Option6CartPage() {
  const { items, subtotal, shipping, total, setQty, remove, clear } = useCart();

  const lines = items.map((it) => ({
    item: it,
    product: allProducts.find((p) => p.slug === it.slug),
  }));

  const empty = lines.length === 0;

  const suggestions = allProducts
    .filter((p) => !items.some((it) => it.slug === p.slug))
    .slice(0, 3);

  return (
    <div className="bg-[#FBF9F4]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#3A6EA5]/20 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-12">
          <Link
            to="/option6/products"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0F1B30]"
          >
            <ArrowLeft size={14} />
            ช้อปต่อ
          </Link>
          <div className="mt-6">
            <span className="eyebrow">My Cart</span>
            <h1 className="mt-3 font-display text-[36px] font-semibold leading-tight tracking-tightish text-balance text-[#0F1B30] md:text-[48px]">
              ตะกร้าของคุณ
              {!empty && (
                <span className="ml-3 text-[24px] font-medium text-[#5C5147] md:text-[28px]">
                  ({items.reduce((s, i) => s + i.qty, 0)} ชิ้น)
                </span>
              )}
            </h1>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-12">
          {empty ? (
            <EmptyState />
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
              {/* Items */}
              <div className="space-y-3">
                {lines.map(({ item, product }) => {
                  if (!product) return null;
                  const linePrice = priceFromString(product.price) * item.qty;
                  return (
                    <article
                      key={item.slug}
                      className="grid grid-cols-[88px_1fr] gap-4 rounded-3xl border border-[#0F1B30]/8 bg-white p-4 md:grid-cols-[120px_1fr_auto] md:gap-5 md:p-5"
                    >
                      <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-[#E5EFF8] to-white">
                        <svg viewBox="0 0 240 320" className="h-20" aria-hidden>
                          <rect x="78" y="14" width="84" height="34" rx="8" fill="#0F1B30" />
                          <rect
                            x="56"
                            y="62"
                            width="128"
                            height="220"
                            rx="22"
                            fill="white"
                            stroke="#3A6EA5"
                            strokeOpacity="0.3"
                          />
                          <text
                            x="120"
                            y="180"
                            textAnchor="middle"
                            fontFamily="Inter"
                            fontWeight="700"
                            fontSize="26"
                            fill="#0F1B30"
                          >
                            Dr.Q
                          </text>
                        </svg>
                      </div>

                      <div className="min-w-0">
                        <div className="text-[11px] font-medium uppercase tracking-widerish text-[#A0958B]">
                          {product.category}
                        </div>
                        <Link
                          to={`/option6/products/${product.slug}`}
                          className="mt-1 block font-display text-[16px] font-semibold leading-tight tracking-tightish text-[#0F1B30] transition hover:text-[#3A6EA5]"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 text-[12px] text-[#5C5147]">
                          {product.servingFormat}
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center rounded-full border border-[#0F1B30]/15 bg-white">
                            <button
                              type="button"
                              onClick={() => setQty(item.slug, item.qty - 1)}
                              aria-label="ลด"
                              className="flex h-8 w-8 items-center justify-center text-[#0F1B30]"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="min-w-6 text-center font-mono text-[13px] tabular-nums text-[#0F1B30]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(item.slug, item.qty + 1)}
                              aria-label="เพิ่ม"
                              className="flex h-8 w-8 items-center justify-center text-[#0F1B30]"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.slug)}
                            className="inline-flex items-center gap-1 text-[12px] text-[#5C5147] transition hover:text-[#0F1B30]"
                          >
                            <Trash2 size={13} />
                            ลบ
                          </button>
                        </div>
                      </div>

                      <div className="col-span-2 flex items-end justify-between border-t border-[#0F1B30]/8 pt-3 md:col-span-1 md:flex-col md:items-end md:justify-between md:border-0 md:pt-0">
                        <div className="text-[11px] uppercase tracking-widerish text-[#A0958B] md:hidden">
                          ยอดรวม
                        </div>
                        <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30] md:text-right md:text-[20px]">
                          {formatTHB(linePrice)}
                        </div>
                        <div className="text-[11px] text-[#5C5147]">
                          {formatTHB(priceFromString(product.price))} / ชิ้น
                        </div>
                      </div>
                    </article>
                  );
                })}

                <div className="flex justify-end pt-3">
                  <button
                    type="button"
                    onClick={clear}
                    className="text-[12px] text-[#5C5147] transition hover:text-[#0F1B30]"
                  >
                    ล้างตะกร้า
                  </button>
                </div>
              </div>

              {/* Summary */}
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-3xl border border-[#0F1B30]/8 bg-white p-6 shadow-[0_1px_2px_rgba(15,27,48,0.04),0_10px_30px_rgba(15,27,48,0.06)]">
                  <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30]">
                    สรุปคำสั่งซื้อ
                  </div>

                  <dl className="mt-5 space-y-3 text-[14px]">
                    <div className="flex justify-between">
                      <dt className="text-[#5C5147]">ยอดรวมสินค้า</dt>
                      <dd className="font-mono tabular-nums text-[#0F1B30]">
                        {formatTHB(subtotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#5C5147]">ค่าจัดส่ง</dt>
                      <dd className="font-mono tabular-nums text-[#0F1B30]">
                        {shipping === 0 ? "ฟรี" : formatTHB(shipping)}
                      </dd>
                    </div>
                    {shipping > 0 && (
                      <div className="rounded-2xl bg-[#FBF9F4] px-3 py-2 text-[11px] text-[#5C5147]">
                        ใช้จ่ายอีก {formatTHB(1500 - subtotal)} เพื่อรับฟรีค่าจัดส่ง
                      </div>
                    )}
                  </dl>

                  <div className="mt-4 border-t border-[#0F1B30]/8 pt-4">
                    <div className="flex items-end justify-between">
                      <div className="text-[13px] font-medium uppercase tracking-widerish text-[#5C5147]">
                        ยอดสุทธิ
                      </div>
                      <div className="font-display text-[28px] font-semibold tracking-tightish text-[#0F1B30]">
                        {formatTHB(total)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F1B30] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)] transition hover:bg-[#1B2F50]"
                  >
                    ดำเนินการต่อ
                    <ArrowRight size={15} />
                  </button>

                  <Link
                    to="/option6/products"
                    className="mt-2 block text-center text-[12px] font-medium text-[#5C5147] underline-offset-4 hover:underline"
                  >
                    หรือช้อปต่อ
                  </Link>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#0F1B30]/8 pt-5 text-[10px] text-[#5C5147]">
                    <div className="flex flex-col items-center gap-1 text-center">
                      <ShieldCheck size={14} className="text-[#5A8A6B]" />
                      ปลอดภัย 100%
                    </div>
                    <div className="flex flex-col items-center gap-1 text-center">
                      <Sparkles size={14} className="text-[#3A6EA5]" />
                      ส่งฟรี &gt; ฿1,500
                    </div>
                    <div className="flex flex-col items-center gap-1 text-center">
                      <ShoppingBag size={14} className="text-[#0F1B30]" />
                      คืนสินค้าได้ 7 วัน
                    </div>
                  </div>
                </div>

                {/* Bundle CTA */}
                <Link
                  to="/option6/bundle"
                  className="mt-4 block overflow-hidden rounded-3xl bg-gradient-to-br from-[#E5EFF8] via-[#FBF9F4] to-[#F5EFE6] p-5 transition hover:-translate-y-0.5"
                >
                  <div className="text-[10px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
                    Save 12% with bundle
                  </div>
                  <div className="mt-2 font-display text-[15px] font-semibold tracking-tightish text-[#0F1B30]">
                    เปลี่ยนเป็นชุด Routine ครบเซ็ต
                  </div>
                  <div className="mt-1 text-[12px] text-[#5C5147]">
                    Hair + Probiotic + Serum รับส่วนลด 12% ทันที
                  </div>
                </Link>
              </aside>
            </div>
          )}

          {/* Suggestions */}
          {!empty && suggestions.length > 0 && (
            <div className="mt-20">
              <div className="text-[11px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
                คุณอาจสนใจ
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {suggestions.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/option6/products/${p.slug}`}
                    className="group rounded-3xl border border-[#0F1B30]/8 bg-white p-6 transition hover:-translate-y-0.5"
                  >
                    <div className="text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
                      {p.category}
                    </div>
                    <div className="mt-2 font-display text-[16px] font-semibold tracking-tightish text-[#0F1B30] transition group-hover:text-[#3A6EA5]">
                      {p.name}
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#5C5147]">
                      {p.shortPositioning}
                    </p>
                    <div className="mt-4 flex items-end justify-between">
                      <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30]">
                        {p.price}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3A6EA5]">
                        ดูรายละเอียด
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FBF9F4]">
        <ShoppingBag size={32} className="text-[#5C5147]" />
      </div>
      <h2 className="mt-6 font-display text-[24px] font-semibold tracking-tightish text-[#0F1B30] md:text-[32px]">
        ตะกร้ายังว่าง
      </h2>
      <p className="mt-2 max-w-[40ch] text-[14px] text-[#5C5147]">
        เริ่มต้นสำรวจสูตรของ Dr.Q หรือทำ Goal Quiz
        เพื่อให้เราแนะนำสูตรที่เหมาะกับคุณ
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/option6/products"
          className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-6 py-3 text-[13px] font-medium text-white"
        >
          ดูสินค้าทั้งหมด
          <ArrowRight size={14} />
        </Link>
        <Link
          to="/option6/quiz"
          className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white px-6 py-3 text-[13px] font-medium text-[#0F1B30]"
        >
          ทำ Goal Quiz
        </Link>
      </div>
    </div>
  );
}
