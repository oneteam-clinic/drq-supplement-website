import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Leaf,
  Droplets,
  Star,
  Shield,
  HeartPulse,
  Microscope,
  Activity,
  ShieldCheck,
  GitBranch,
} from "lucide-react";
import SectionHeading from "@/components/option6/SectionHeading";
import GoalTile from "@/components/option6/GoalTile";
import RoutineTimeline from "@/components/option6/RoutineTimeline";
import BenefitCard from "@/components/option6/BenefitCard";
import BlogCard from "@/components/option6/BlogCard";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog";

export default function Option6HomePage() {
  return (
    <div className="bg-[#FBF9F4]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#3A6EA5]/30 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/35 to-transparent blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-[1240px] gap-12 px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 md:grid-cols-[1.1fr_1fr] md:items-center md:pb-28 md:pt-24">
          <div>
            <span className="eyebrow">
              Smart daily science · everyday use
            </span>
            <h1 className="mt-5 font-display text-[36px] font-semibold leading-[1.05] tracking-tightish text-balance text-[#0F1B30] sm:mt-6 sm:text-[42px] md:text-[60px]">
              ดูแลตัวเอง ให้ง่ายขึ้น ทุกวัน — บนหลัก scientific premium
            </h1>
            <p className="mt-5 max-w-[55ch] text-[15px] leading-[1.7] text-[#5C5147] sm:mt-6 md:text-[17px]">
              อาหารเสริมและเซรั่มที่ออกแบบรอบกลไกจริง ใช้ทุกวันได้สบายใจ
              ไม่ overload และซื้อซ้ำง่าย
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/option6/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_4px_18px_rgba(15,27,48,0.22)] transition hover:bg-[#1B2F50]"
              >
                เริ่มต้นเลย
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/option6/quiz"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F1B30]/15 bg-white/80 px-7 py-3.5 text-[14px] font-medium text-[#0F1B30] backdrop-blur transition hover:border-[#0F1B30]/30"
              >
                ทำ Goal Quiz
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-[13px] text-[#5C5147]">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-[#D8B66B]" />
                <span>
                  <strong className="text-[#0F1B30]">4.8/5</strong> · 1,200+ รีวิว
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#5A8A6B]" />
                <span>Effective-dose ทุกสาร</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#3A6EA5]" />
                <span>เห็นผลใน 8–12 สัปดาห์</span>
              </div>
            </div>
          </div>

          {/* Right — featured product */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-[#E5EFF8] to-[#F2EDE3] p-2 shadow-[0_30px_80px_rgba(15,27,48,0.18)]">
              <div className="rounded-[22px] bg-white p-7">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-[#0F1B30] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-white">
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
                      <linearGradient id="bottle6" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#E5EFF8" />
                      </linearGradient>
                    </defs>
                    <rect x="78" y="14" width="84" height="34" rx="8" fill="#0F1B30" />
                    <rect x="92" y="48" width="56" height="14" rx="3" fill="#3A6EA5" />
                    <rect
                      x="56"
                      y="62"
                      width="128"
                      height="200"
                      rx="22"
                      fill="url(#bottle6)"
                      stroke="#3A6EA5"
                      strokeOpacity="0.3"
                    />
                    <text
                      x="120"
                      y="158"
                      textAnchor="middle"
                      fontFamily="Inter, system-ui"
                      fontWeight="700"
                      fontSize="26"
                      fill="#0F1B30"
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
                      fill="#0F1B30"
                      opacity="0.55"
                      letterSpacing="3"
                    >
                      HAIR
                    </text>
                  </svg>
                </div>

                <div className="mt-2">
                  <div className="text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
                    เส้นผม · ภายใน
                  </div>
                  <h3 className="mt-1 font-display text-[20px] font-semibold tracking-tightish text-[#0F1B30]">
                    Dr.Q Hair Vitamin
                  </h3>
                  <p className="mt-1 text-[13px] text-[#5C5147]">
                    Evidence-based hair support — ใช้ทุกวันได้สบายใจ
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="font-display text-[24px] font-semibold tracking-tightish text-[#0F1B30]">
                    ฿1,290
                  </div>
                  <Link
                    to="/option6/products/hair-vitamin"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B30] px-4 py-2 text-[12px] font-medium text-white"
                  >
                    ดูรายละเอียด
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
            <SectionHeading
              eyebrow="Choose by Goal"
              title={
                <>
                  เลือกตาม
                  <br />
                  เป้าหมายของคุณ
                </>
              }
            />
            <Link
              to="/option6/products"
              className="hidden rounded-full border border-[#0F1B30]/15 bg-white px-4 py-2 text-[12px] font-medium text-[#0F1B30] md:inline-flex"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <GoalTile
              icon={Sparkles}
              hue="blue"
              tag="Top Pick"
              title="ดูแลเส้นผมจากภายใน"
              body="DHT control + keratin support เห็นผลใน 8–12 สัปดาห์"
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
            <SectionHeading
              eyebrow="Bestsellers"
              title={
                <>
                  สินค้ายอดนิยม
                  <br />
                  ของ Dr.Q
                </>
              }
            />
            <Link
              to="/option6/products"
              className="hidden rounded-full bg-[#0F1B30] px-5 py-2.5 text-[12px] font-medium text-white md:inline-flex"
            >
              ช้อปทั้งหมด →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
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
            <SectionHeading
              eyebrow="Daily Routine System"
              title={
                <>
                  ทำตามกิจวัตร
                  <br />
                  ไม่ต้องคิดเยอะ
                </>
              }
              subtitle="เราออกแบบสินค้าให้ทำงานคู่กันใน 1 วัน — เริ่มเช้าด้วย Probiotic, ตามด้วย Hair Vitamin, ปิดวันด้วย Serum"
            />
            <Link
              to="/option6/bundle"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F1B30] px-5 py-2.5 text-[13px] font-medium text-white"
            >
              ดูชุด Routine bundle
              <ArrowRight size={14} />
            </Link>
          </div>

          <RoutineTimeline />
        </div>
      </section>

      {/* Evidence Framework — softer, ecosystem language */}
      <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Evidence Framework"
            title={
              <>
                4 คำถามที่ทุกสาร
                <br />
                ต้องตอบได้
              </>
            }
            subtitle="ก่อนเข้าสู่สูตร ทุก ingredient ต้องผ่าน 4 เกณฑ์นี้ — ไม่มีตัวที่อยู่เพราะ trend หรือ marketing"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                k: "01",
                t: "Mechanism",
                d: "อธิบาย pathway ที่สารตัวนี้เกี่ยวข้องอย่างชัดเจน",
                Icon: Microscope,
                hue: "from-[#EAF1FA]",
                ink: "#3A6EA5",
              },
              {
                k: "02",
                t: "Dose",
                d: "อยู่ในระดับที่งานวิจัยใช้จริง — ไม่ใช่ระดับฉลาก",
                Icon: Activity,
                hue: "from-[#E6EFE8]",
                ink: "#5A8A6B",
              },
              {
                k: "03",
                t: "Evidence",
                d: "ระดับหลักฐานต้องอย่างน้อย Moderate ในงานที่เกี่ยวข้อง",
                Icon: ShieldCheck,
                hue: "from-[#F5EFE6]",
                ink: "#A88652",
              },
              {
                k: "04",
                t: "Role",
                d: "อธิบายได้ว่าตัวนี้มีบทบาทอะไรในแบรนด์",
                Icon: GitBranch,
                hue: "from-[#F0E9F4]",
                ink: "#7A6BA0",
              },
            ].map(({ k, t, d, Icon, hue, ink }) => (
              <article
                key={k}
                className={`group flex flex-col rounded-[28px] border border-white bg-gradient-to-br ${hue} via-white to-white p-7 transition hover:-translate-y-0.5 md:p-8`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: ink }}
                  >
                    {k}
                  </span>
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/85 shadow-[0_1px_2px_rgba(15,27,48,0.05)]"
                    style={{ color: ink }}
                  >
                    <Icon size={18} />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-semibold leading-tight tracking-tightish text-[#0F1B30]">
                  {t}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5C5147]">
                  {d}
                </p>
              </article>
            ))}
          </div>

          {/* Closing line */}
          <p className="mx-auto mt-12 max-w-[60ch] text-center text-[14px] leading-[1.8] text-[#5C5147] md:text-[15px]">
            ถ้าสารตัวใดตอบ 4 ข้อนี้ไม่ได้ — มันจะไม่อยู่ในสูตรของเรา
            ไม่ว่าจะดูดีบนฉลากแค่ไหน
          </p>
        </div>
      </section>

      {/* Research teaser */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Research & Notes"
              title={
                <>
                  อ่านงานวิจัย
                  <br />
                  เบื้องหลังสูตร
                </>
              }
              subtitle="บันทึกจากสตูดิโอ — งานวิจัยที่ใช้ตัดสินใจ, mechanism note, และอัปเดตของผลิตภัณฑ์"
            />
            <Link
              to="/option6/blog"
              className="hidden rounded-full bg-[#0F1B30] px-5 py-2.5 text-[12px] font-medium text-white md:inline-flex"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-[#FBF9F4]">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20">
          <SectionHeading
            eyebrow="Customer Voices"
            title="เสียงจากผู้ใช้จริง"
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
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
                className="rounded-3xl border border-[#0F1B30]/8 bg-white p-6"
              >
                <span className="rounded-full bg-[#FBF9F4] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#0F1B30]">
                  {tag}
                </span>
                <p className="mt-4 text-[14px] leading-relaxed text-[#0F1B30]">
                  {b}
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#0F1B30]/8 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1B30] text-[13px] font-semibold text-white">
                    {n.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display text-[13px] font-semibold tracking-tightish text-[#0F1B30]">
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
          <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F1B30] to-[#1F4677] p-10 text-center text-white md:p-16">
            <Sparkles className="mx-auto" size={28} />
            <h2 className="mt-4 font-display text-[30px] font-semibold leading-tight tracking-tightish text-balance md:text-[44px]">
              เริ่มกิจวัตรใหม่วันนี้
            </h2>
            <p className="mx-auto mt-3 max-w-[50ch] text-[14px] text-white/80">
              เลือกชุดเริ่มต้นที่เหมาะกับเป้าหมายของคุณ —
              ส่งฟรีออเดอร์แรกและได้ Goal Quiz ฟรี
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/option6/products"
                className="rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#0F1B30]"
              >
                ดูสินค้า
              </Link>
              <Link
                to="/option6/quiz"
                className="rounded-full border border-white/40 px-6 py-3 text-[13px] font-semibold text-white"
              >
                ทำ Goal Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
