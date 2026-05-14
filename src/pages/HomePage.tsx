import { Link } from "react-router-dom";
import {
  ArrowRight,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Activity,
  GitBranch,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { products } from "@/data/products";
import {
  brand,
  doctrinePillars,
  customerBenefits,
  trustPoints,
} from "@/data/brand";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-silver-200 bg-bone-50">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[1.15fr_1fr] md:items-center md:py-28">
          <div className="space-y-7">
            <span className="eyebrow">Scientific Premium · Evidence-led</span>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tightish text-ink-900 sm:text-5xl md:text-6xl">
              {brand.tagline}
            </h1>
            <p className="max-w-prose2 text-base leading-relaxed text-silver-500 sm:text-lg">
              {brand.taglineThai}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn-primary">
                ดูผลิตภัณฑ์
                <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-ghost">
                ดูหลักการออกแบบสูตร
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-silver-200 pt-8">
              <Stat label="Pillars of doctrine" value="06" />
              <Stat label="Active products" value="03" />
              <Stat label="Mechanism layers" value="14" />
            </dl>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-clinic-50/60 blur-2xl" />
            <div className="relative card-soft overflow-hidden p-8">
              <div className="grid gap-4">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widerish text-clinic-600">
                  <span>Mechanism Map · sample</span>
                  <span>v1.0</span>
                </div>
                <HeroDiagram />
                <p className="text-xs leading-relaxed text-silver-500">
                  ทุกสูตรของ Dr.Q เริ่มต้นจาก mechanism diagram
                  ก่อนถูกแปลเป็นรายการสารและฉลาก
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTRINE */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading
          eyebrow="Brand doctrine"
          title="หลักการที่ทำให้ Dr.Q ไม่ใช่อาหารเสริมทั่วไป"
          body="Dr.Q ไม่แข่งจำนวนสาร ไม่แข่งคำกล่าวอ้าง — เราแข่งความแม่นยำของกลไก และการออกแบบสูตรเป็นระบบ"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctrinePillars.map((pillar, i) => (
            <article key={pillar.id} className="card flex h-full flex-col gap-4 p-6">
              <div className="flex items-center justify-between">
                <span className="num-badge">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[11px] uppercase tracking-widerish text-silver-400">
                  Doctrine
                </span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-ink-900">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-silver-500">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-white">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="Product categories"
            title="ออกแบบรอบกลไก ไม่ได้ออกแบบรอบ trend"
            body="แต่ละหมวดของ Dr.Q ตอบโจทย์เฉพาะ — โดยมีกลไกที่ระบุได้ ไม่ใช่หมวดที่ตั้งตามชื่อตลาด"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <CategoryCard
              icon={<Activity size={20} />}
              title="Hair · Internal"
              body="สนับสนุนวงจรการเติบโตของเส้นผมจากภายใน รอบกลไก DHT, follicle protection, keratin support"
              to="/products"
            />
            <CategoryCard
              icon={<Sparkles size={20} />}
              title="Topical · Scalp"
              body="ดูแลที่ต้นตอ — เซรั่มที่รวม active complex ในความเข้มข้นที่งานวิจัยใช้จริง"
              to="/products"
            />
            <CategoryCard
              icon={<GitBranch size={20} />}
              title="Gut · Microbiome"
              body="ระบบ probiotic ที่ออกแบบ delivery — ไม่ใช่เพียงตัวเลข CFU บนฉลาก"
              to="/products"
            />
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-page py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured products"
            title="ผลิตภัณฑ์ที่ออกแบบจากกลไกจริง"
          />
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:gap-2.5"
          >
            ดูทั้งหมด <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* EVIDENCE ARCHITECTURE */}
      <section className="bg-ink-900 text-bone-50">
        <div className="container-page py-20 sm:py-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-start">
            <div className="max-w-prose2">
              <span className="text-[11px] uppercase tracking-widerish text-clinic-300">
                Evidence architecture
              </span>
              <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-4xl">
                ทุกสารต้องตอบ 4 คำถามก่อนเข้าสู่สูตร
              </h2>
              <p className="mt-4 text-base leading-relaxed text-clinic-200">
                Dr.Q ไม่ใช้คำว่า ‘premium’ เพื่อทำการตลาด — เราใช้กระบวนการ
                ออกแบบสูตรที่ตรวจสอบได้ในทุก ingredient
              </p>
              <Link
                to="/evidence"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-white"
              >
                ดูสถาปัตยกรรมหลักฐาน
                <ArrowRight size={16} />
              </Link>
            </div>

            <ol className="grid gap-3">
              {[
                {
                  title: "Mechanism — กลไกชัดเจน",
                  body: "อธิบายได้ว่าสารทำงานอย่างไรในระดับชีวภาพ",
                },
                {
                  title: "Evidence — ระดับหลักฐาน",
                  body: "Strong / Moderate / Emerging — ระบุตามวรรณกรรมจริง",
                },
                {
                  title: "Dose — นโยบาย dose",
                  body: "Clinical / Effective / Co-factor / Carrier — ไม่ใส่เพื่อโชว์",
                },
                {
                  title: "Brand role — บทบาทใน perception",
                  body: "ทุกสารมีบทบาทต่อภาพลักษณ์แบรนด์ที่ตั้งใจ",
                },
              ].map((item, i) => (
                <li
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-bone-50/10 bg-bone-50/[0.04] p-5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bone-50/10 text-xs font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-bone-50">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-clinic-200">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* MECHANISM MAP — sample */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading
          eyebrow="Mechanism map"
          title="ทุก node มีบทบาท — ไม่มีสารใดเข้ามาเพื่อเติมพื้นที่ฉลาก"
          body="ตัวอย่างจาก Dr.Q Hair Vitamin: ห้ากลไกที่ออกแบบให้สนับสนุนกัน"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            "DHT Control",
            "Follicle Protection",
            "Keratin Support",
            "Microcirculation",
            "Visible Growth",
          ].map((label, i) => (
            <div
              key={label}
              className="card flex h-full flex-col gap-3 p-5"
            >
              <span className="num-badge">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-sm font-semibold text-ink-900">{label}</p>
              <p className="text-xs text-silver-500">
                node #{i + 1} ใน Hair Vitamin mechanism map
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTOR / SCIENTIFIC TRUST */}
      <section className="bg-bone-100">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center md:py-24">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-soft">
            <Stethoscope size={42} className="text-ink-900" />
          </div>
          <div className="max-w-prose2">
            <span className="eyebrow">Doctor-led, not doctor-as-decoration</span>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl">
              สูตรที่ออกแบบโดยทีมที่อ่านงานวิจัยเป็นภาษาแม่
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-silver-600">
              {trustPoints.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-clinic-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CUSTOMER BENEFIT */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading
          eyebrow="What you get"
          title="สิ่งที่ผู้ใช้ Dr.Q ได้จริง"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {customerBenefits.map((b, i) => (
            <article key={b.id} className="card-soft flex h-full flex-col gap-3 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-bone-50">
                <Microscope size={18} />
              </div>
              <h3 className="text-base font-semibold text-ink-900">{b.title}</h3>
              <p className="text-sm leading-relaxed text-silver-500">{b.body}</p>
              <span className="mt-auto text-[11px] uppercase tracking-widerish text-silver-400">
                {String(i + 1).padStart(2, "0")} / {customerBenefits.length}
              </span>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="พร้อมดูสูตรที่ออกแบบจากกลไกจริง?"
        body="เริ่มจากดูผลิตภัณฑ์ของเรา หรืออ่านสถาปัตยกรรมหลักฐานก่อนตัดสินใจ"
        primary={{ label: "ดูผลิตภัณฑ์", to: "/products" }}
        secondary={{ label: "ดู Evidence Architecture", to: "/evidence" }}
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-widerish text-silver-400">
        {label}
      </dt>
      <dd className="mt-1 text-2xl font-semibold tabular-nums text-ink-900">
        {value}
      </dd>
    </div>
  );
}

function CategoryCard({
  icon,
  title,
  body,
  to,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-silver-200 bg-bone-50 p-6 transition hover:border-ink-900/30 hover:bg-white"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-bone-50">
        {icon}
      </span>
      <h3 className="text-base font-semibold text-ink-900">{title}</h3>
      <p className="text-sm leading-relaxed text-silver-500">{body}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 transition group-hover:gap-2.5">
        ดูในหมวดนี้ <ArrowRight size={14} />
      </span>
    </Link>
  );
}

function HeroDiagram() {
  const nodes = [
    { x: 40, y: 60, label: "Mechanism" },
    { x: 160, y: 30, label: "Evidence" },
    { x: 280, y: 60, label: "Dose" },
    { x: 220, y: 150, label: "Perception" },
    { x: 100, y: 150, label: "Formula" },
  ];
  return (
    <svg viewBox="0 0 320 200" className="w-full">
      <defs>
        <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <g stroke="url(#line)" strokeWidth="1" fill="none">
        <path d={`M${nodes[0].x} ${nodes[0].y} L${nodes[1].x} ${nodes[1].y}`} />
        <path d={`M${nodes[1].x} ${nodes[1].y} L${nodes[2].x} ${nodes[2].y}`} />
        <path d={`M${nodes[2].x} ${nodes[2].y} L${nodes[3].x} ${nodes[3].y}`} />
        <path d={`M${nodes[3].x} ${nodes[3].y} L${nodes[4].x} ${nodes[4].y}`} />
        <path d={`M${nodes[4].x} ${nodes[4].y} L${nodes[0].x} ${nodes[0].y}`} />
        <path d={`M${nodes[1].x} ${nodes[1].y} L${nodes[4].x} ${nodes[4].y}`} />
        <path d={`M${nodes[2].x} ${nodes[2].y} L${nodes[4].x} ${nodes[4].y}`} />
      </g>
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="6" fill="#0B1F3A" />
          <circle cx={n.x} cy={n.y} r="12" fill="#0B1F3A" opacity="0.08" />
          <text
            x={n.x}
            y={n.y - 14}
            textAnchor="middle"
            fontFamily="Inter"
            fontSize="9"
            fontWeight="500"
            fill="#0B1F3A"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
