import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Sparkles, ShoppingBag } from "lucide-react";

const navLinks = [
  { to: "/option3", label: "หน้าแรก", end: true },
  { to: "/option3/products", label: "สินค้า" },
  { to: "/option3/products/hair-vitamin", label: "Routine" },
];

export default function Option3Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EDE6DA] bg-[#FBF9F4]/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-6">
        <NavLink to="/option3" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#27425C] to-[#7AA9D8] text-white">
            <Sparkles size={15} />
          </div>
          <div className="leading-tight">
            <div className="text-[18px] font-semibold tracking-tight text-[#27425C]">
              Dr.Q
            </div>
            <div className="text-[10px] tracking-wide text-[#A0958B]">
              everyday science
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
                    ? "bg-[#27425C] text-white"
                    : "text-[#27425C] hover:bg-[#27425C]/[0.08]",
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
            className="rounded-full border border-[#27425C]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#27425C] transition hover:border-[#27425C]/30"
          >
            Goal Quiz
          </button>
          <button
            type="button"
            aria-label="ตะกร้า"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#27425C] to-[#3A5C7A] text-white"
          >
            <ShoppingBag size={15} />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F5C16C] px-1 text-[10px] font-semibold text-[#27425C]">
              2
            </span>
          </button>
        </div>

        <button
          type="button"
          aria-label="menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#27425C]/15 bg-white md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#EDE6DA] bg-[#FBF9F4] md:hidden">
          <nav className="mx-auto flex w-full max-w-[1240px] flex-col gap-1 p-4">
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
                      ? "bg-[#27425C] text-white"
                      : "text-[#27425C] hover:bg-white",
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
