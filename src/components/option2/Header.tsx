import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Stethoscope } from "lucide-react";

const navLinks = [
  { to: "/option2", label: "Overview", end: true },
  { to: "/option2/products", label: "Formulary" },
  { to: "/option2/products/hair-vitamin", label: "Case Study" },
];

export default function Option2Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-6">
        <NavLink to="/option2" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0E1E36] text-white">
            <Stethoscope size={16} />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-[19px] font-medium text-[#0E1E36]">
              Dr.<span className="text-[#1E5A6B]">Q</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Clinical Formulation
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
                  "px-4 py-2 text-[13px] font-medium tracking-wide transition",
                  isActive
                    ? "text-[#0E1E36] underline decoration-[#1E5A6B] decoration-2 underline-offset-[6px]"
                    : "text-slate-600 hover:text-[#0E1E36]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
            Dr.Q · Option 2
          </span>
          <button
            type="button"
            className="rounded-sm border border-[#0E1E36] bg-[#0E1E36] px-4 py-2 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#1B3458]"
          >
            Request Brief
          </button>
        </div>

        <button
          type="button"
          aria-label="menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto flex w-full max-w-[1240px] flex-col px-6 py-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "border-b border-slate-100 px-1 py-3 text-[13px]",
                    isActive ? "text-[#0E1E36]" : "text-slate-600",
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
