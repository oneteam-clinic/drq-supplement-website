import { Link } from "react-router-dom";
import Logo from "./Logo";
import { navLinks } from "@/data/brand";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-silver-200 bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-prose2 text-sm leading-relaxed text-silver-500">
            Dr.Q Supplement — แบรนด์อาหารเสริมระดับ Scientific Premium ที่ยึดหลัก
            Precision over Quantity ทุกสารต้องมีกลไกชัด มี dose ที่สมเหตุสมผล
            และมีบทบาทต่อ brand perception ที่อธิบายได้
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip">Evidence-based</span>
            <span className="chip">Dose Integrity</span>
            <span className="chip">Mechanism-led</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">เมนู</h4>
          <ul className="mt-4 space-y-3 text-sm text-silver-500">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-ink-900">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">ติดต่อ / ช่วยเหลือ</h4>
          <ul className="mt-4 space-y-3 text-sm text-silver-500">
            <li>support@drq.example</li>
            <li>นโยบายความเป็นส่วนตัว</li>
            <li>เงื่อนไขการให้บริการ</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-silver-200">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-xs text-silver-400 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Dr.Q Supplement. Mockup site — for design reference only.</p>
          <p className="uppercase tracking-widerish">
            Precision · Evidence · Restraint
          </p>
        </div>
      </div>
    </footer>
  );
}
