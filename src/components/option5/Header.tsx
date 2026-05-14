import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";

const navLinks = [
  { to: "/option5", label: "หน้าแรก", end: true },
  { to: "/option5/products", label: "ผลิตภัณฑ์" },
  { to: "/option5/blog", label: "Research" },
  { to: "/option5/about", label: "หลักการแบรนด์" },
];

export default function Option5Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F1B30]/[0.08] bg-[#FAFAF7]/80 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between px-6">
        <NavLink to="/option5" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1B30] to-[#3A6EA5] text-white">
            <span className="text-[15px] font-semibold tracking-tight">Q</span>
          </div>
          <div className="leading-tight">
            <div className="text-[18px] font-semibold tracking-tight text-[#0F1B30]">
              Dr.Q
            </div>
            <div className="text-[10px] tracking-[0.18em] text-[#5A6478]">
              SUPPLEMENT
            </div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                [
                  "rounded-full px-4 py-2 text-[13px] font-medium transition",
                  isActive
                    ? "bg-[#0F1B30] text-white"
                    : "text-[#5A6478] hover:bg-[#0F1B30]/[0.06] hover:text-[#0F1B30]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            className="rounded-full border border-[#0F1B30]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#0F1B30] transition hover:border-[#0F1B30]/30"
          >
            ค้นหา
          </button>
          <button
            type="button"
            aria-label="ตะกร้า"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1B30] text-white transition hover:bg-[#1B2F50]"
          >
            <ShoppingBag size={15} />
          </button>
        </div>

        <button
          type="button"
          aria-label="menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F1B30]/15 bg-white md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#0F1B30]/10 bg-[#FAFAF7] md:hidden">
          <nav className="mx-auto flex w-full max-w-[1240px] flex-col gap-1 px-6 py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "rounded-2xl px-4 py-3 text-[14px]",
                    isActive
                      ? "bg-[#0F1B30] text-white"
                      : "text-[#0F1B30] hover:bg-white",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
