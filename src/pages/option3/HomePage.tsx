import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  HeartPulse,
  Leaf,
  Sun,
  Droplets,
  Star,
  Shield,
} from "lucide-react";
import GoalTile from "@/components/option3/GoalTile";
import RoutineTimeline from "@/components/option3/RoutineTimeline";
import BenefitCard from "@/components/option3/BenefitCard";
import { products } from "@/data/products";

export default function Option3HomePage() {
  return (
    <div className="bg-[#FBF9F4]">
      {/* HERO — friendly, lifestyle, gradient */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#7AA9D8]/40 to-[#FBF9F4]/0 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/40 to-[#FBF9F4]/0 blur-3xl" />

        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:items-center md:pb-28 md:pt-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27425C]/15 bg-white px-3 py-1.5 text-[11px] font-medium text-[#27425C]">
              <Sparkles size={12} className="text-[#7AA9D8]" />
              Smart daily science
            </div>
            <h1 className="mt-6 text-[42px] font-semibold leading-[1.05] tracking-tight text-[#27425C] md:text-[64px]">
              ดูแลตัวเอง
              <br />
              <span className="text-[#7AA9D8]">ให้ง่ายขึ้น</span> ทุกวัน
            </h1>
            <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-[#5C5147] md:text-[16px]">
              อาหารเสริมและเซรั่มสไตล์ premium ที่ออกแบบรอบกลไกจริง —
              ใช้ทุกวันได้สบายใจ ไม่ overload และซื้อซ้ำง่าย
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/option3/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#27425C] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(39,66,92,0.25)] transition hover:bg-[#1B2F45]"
              >
                เริ่มต้นเลย
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/option3/products/hair-vitamin"
                className="inline-flex items-center gap-2 rounded-full border border-[#27425C]/15 bg-white/70 px-6 py-3.5 text-[14px] font-medium text-[#27425C] backdrop-blur transition hover:border-[#27425C]/30"
              >
                ทำ Goal Quiz
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-[13px] text-[#5C5147]">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-[#D8B66B]" />
                <span>
                  <strong className="text-[#27425C]">4.8/5</strong> · 1,200+ รีวิว
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#A8C5B5]" />
                <span>Effective-dose ทุกสาร</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#7AA9D8]" />
                <span>เห็นผลใน 8–12 สัปดาห์</span>
              </div>
            </div>
          </div>

          {/* Right — featured product card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-[#E5EFF8] to-[#F2EDE3] p-2 shadow-[0_30px_80px_rgba(39,66,92,0.18)]">
              <div className="rounded-[22px] bg-white p-7">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-[#27425C] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Daily · Bestseller
                  </span>
                  <div className="flex items-center gap-1 text-[#D8B66B]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center">
                  <svg viewBox="0 0 240 280" className="h-56" aria-hidden>
                    <defs>
                      <linearGradient id="bottle3" x1="0" y1="0" x2="0" y2="1">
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
                      height="200"
                      rx="22"
                      fill="url(#bottle3)"
                      stroke="#7AA9D8"
                      strokeOpacity="0.3"
                    />
                    <text
                      x="120"
                      y="158"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="700"
                      fontSize="26"
                      fill="#27425C"
                    >
                      Dr.Q
                    </text>
                    <text
                      x="120"
                      y="180"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="500"
                      fontSize="10"
                      fill="#27425C"
                      opacity="0.6"
                      letterSpacing="3"
                    >
                      HAIR
                    </text>
                  </svg>
                </div>

                <div className="mt-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                    เส้นผม · ภายใน
                  </div>
                  <h3 className="mt-1 text-[20px] font-semibold text-[#27425C]">
                    Dr.Q Hair Vitamin
                  </h3>
                  <p className="mt-1 text-[13px] text-[#5C5147]">
                    Evidence-based hair support — ใช้ทุกวันได้สบายใจ
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="text-[24px] font-semibold text-[#27425C]">
                    ฿1,290
                  </div>
                  <Link
                    to="/option3/products/hair-vitamin"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#27425C] px-4 py-2 text-[12px] font-medium text-white"
                  >
                    เพิ่มลงตะกร้า
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose by Goal */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="flex items-end justify-between gap-8">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                Choose by Goal
              </div>
              <h2 className="mt-2 text-[32px] font-semibold leading-tight text-[#27425C] md:text-[40px]">
                เลือกตามเป้าหมายของคุณ
              </h2>
            </div>
            <Link
              to="/option3/products"
              className="hidden rounded-full border border-[#27425C]/15 bg-white px-4 py-2 text-[12px] font-medium text-[#27425C] md:inline-flex"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <GoalTile
              icon={Sparkles}
              hue="blue"
              tag="Top Pick"
              title="ดูแลเส้นผมจากภายใน"
              body="DHT control + keratin support เห็นผลภายใน 8–12 สัปดาห์"
            />
            <GoalTile
              icon={Leaf}
              hue="sage"
              tag="Daily"
              title="สมดุลลำไส้ทุกวัน"
              body="DRcaps probiotic + prebiotic ที่จำเพาะ"
            />
            <GoalTile
              icon={Droplets}
              hue="lilac"
              tag="PM Routine"
              title="หนังศีรษะที่แข็งแรง"
              body="Triple Complex serum 3% Redensyl + 3% Procapil + 1% Baicapil"
            />
            <GoalTile
              icon={HeartPulse}
              hue="warm"
              tag="Coming"
              title="ภูมิคุ้มกันรายวัน"
              body="กำลังพัฒนา · ออกแบบรอบกลไกจริงเหมือนสูตรอื่น"
            />
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="flex items-end justify-between gap-8">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
                Bestsellers
              </div>
              <h2 className="mt-2 text-[32px] font-semibold leading-tight text-[#27425C] md:text-[40px]">
                สินค้ายอดนิยม
              </h2>
            </div>
            <Link
              to="/option3/products"
              className="hidden rounded-full bg-[#27425C] px-5 py-2.5 text-[12px] font-medium text-white md:inline-flex"
            >
              ช้อปทั้งหมด →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <BenefitCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Daily Routine System */}
      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:items-start">
          <div className="md:sticky md:top-24">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
              Daily Routine System
            </div>
            <h2 className="mt-2 text-[32px] font-semibold leading-tight text-[#27425C] md:text-[42px]">
              ทำตามกิจวัตร —<br />
              ไม่ต้องคิดเยอะ
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#5C5147]">
              เราออกแบบสินค้าให้ทำงานคู่กันใน 1 วัน — เริ่มเช้าด้วย Probiotic,
              ตามด้วย Hair Vitamin, ปิดวันด้วย Serum
            </p>
            <Link
              to="/option3/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#27425C] px-5 py-2.5 text-[13px] font-medium text-white"
            >
              สร้างกิจวัตรของฉัน
              <ArrowRight size={14} />
            </Link>
          </div>

          <RoutineTimeline />
        </div>
      </section>

      {/* Why Dr.Q simplified */}
      <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0958B]">
              Why Dr.Q
            </div>
            <h2 className="mt-2 text-[32px] font-semibold leading-tight text-[#27425C] md:text-[42px]">
              วิทยาศาสตร์ที่ไม่ทำให้ปวดหัว
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "ใส่เท่าที่จำเป็น",
                d: "Precision over Quantity — ทุกสารต้องอยู่ใน effective-dose",
                Icon: Sparkles,
                hue: "from-[#E5EFF8]",
              },
              {
                t: "เห็นผลในความเป็นจริง",
                d: "ออกแบบจาก mechanism จริง ไม่ใช่ marketing claim",
                Icon: HeartPulse,
                hue: "from-[#E6EFE8]",
              },
              {
                t: "ใช้ทุกวันได้สบายใจ",
                d: "Dose ที่ปลอดภัยสำหรับการใช้ระยะยาว",
                Icon: Sun,
                hue: "from-[#F5EFE6]",
              },
            ].map(({ t, d, Icon, hue }) => (
              <div
                key={t}
                className={`rounded-3xl border border-white bg-gradient-to-br ${hue} to-white p-7`}
              >
                <Icon size={20} className="text-[#27425C]" />
                <div className="mt-4 text-[18px] font-semibold text-[#27425C]">
                  {t}
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "Pim · 28",
                t: "ใช้คู่กัน Hair Vitamin + Serum",
                b: "“ทานง่าย ขนาด dose ไม่อึดอัด ใช้ได้ทุกวันจริง ๆ”",
                tag: "Hair routine",
              },
              {
                n: "Toey · 35",
                t: "Probiotic ตอนเช้า",
                b: "“ทานก่อนกาแฟทุกเช้า รู้สึกระบบดีขึ้นใน 3 สัปดาห์”",
                tag: "Daily gut",
              },
              {
                n: "Aim · 31",
                t: "Serum ก่อนนอน",
                b: "“กลิ่นไม่ฉุน ซึมไว ไม่เลอะหมอน เป็นตัวที่ใช้ต่อเนื่องที่สุด”",
                tag: "Scalp care",
              },
            ].map(({ n, t, b, tag }) => (
              <article
                key={n}
                className="rounded-3xl border border-[#EDE6DA] bg-[#FBF9F4] p-6"
              >
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#27425C]">
                  {tag}
                </span>
                <p className="mt-4 text-[14px] leading-relaxed text-[#27425C]">
                  {b}
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#EDE6DA] pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#27425C] text-[13px] font-semibold text-white">
                    {n.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#27425C]">
                      {n}
                    </div>
                    <div className="text-[11px] text-[#A0958B]">{t}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-20">
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#27425C] to-[#3A5C7A] p-10 text-center text-white md:p-16">
            <Sparkles className="mx-auto" size={28} />
            <h2 className="mt-4 text-[30px] font-semibold leading-tight md:text-[44px]">
              เริ่มกิจวัตรใหม่วันนี้
            </h2>
            <p className="mx-auto mt-3 max-w-[50ch] text-[14px] text-white/80">
              เลือกชุดเริ่มต้นที่เหมาะกับเป้าหมายของคุณ —
              ส่งฟรีออเดอร์แรกและได้ Goal Quiz ฟรี
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/option3/products"
                className="rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#27425C]"
              >
                ดูสินค้า
              </Link>
              <button className="rounded-full border border-white/40 px-6 py-3 text-[13px] font-semibold text-white">
                ทำ Goal Quiz
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
