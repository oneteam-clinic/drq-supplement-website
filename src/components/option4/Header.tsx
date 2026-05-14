import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Plus } from "lucide-react";

const navLinks = [
  { to: "/option4", label: "Overview", end: true },
  { to: "/option4/products", label: "Data Sheet" },
  { to: "/option4/products/hair-vitamin", label: "Spec · F-001" },
];

export default function Option4Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#CBD5E1] bg-white">
      {/* Compliance ribbon */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto flex h-7 w-full max-w-[1320px] items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
          <div className="flex items-center gap-4">
            <span>Lot · DRQ-24-A03</span>
            <span className="hidden sm:inline">Rev · 03</span>
            <span className="hidden md:inline">Issued · 2024-Q2</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">GMP</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">ISO 22000</span>
            <span className="hidden sm:inline">·</span>
            <span>HALAL</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between px-6">
        <NavLink to="/option4" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center bg-[#0D9488]">
            <Plus size={18} strokeWidth={2.5} className="text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-[18px] font-semibold tracking-tight text-[#0F172A]">
              Dr.Q
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#64748B]">
              Pharma Studio
            </div>
          </div>
        </NavLink>

        <nav className="hidden items-center md:flex">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                [
                  "border-b-2 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition",
                  isActive
                    ? "border-[#0D9488] text-[#0F172A]"
                    : "border-transparent text-[#64748B] hover:text-[#0F172A]",
                ].join(" ")
              }
            >
              <span className="text-[#0D9488]">{String(i + 1).padStart(2, "0")}</span>
              <span className="ml-2">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button className="border border-[#CBD5E1] bg-white px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#0D9488]">
            Spec PDF ↓
          </button>
          <button className="bg-[#0F172A] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#0D9488]">
            Order Form
          </button>
        </div>

        <button
          type="button"
          aria-label="menu"
          className="inline-flex h-9 w-9 items-center justify-center border border-[#CBD5E1] md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-white md:hidden">
          <nav className="mx-auto flex w-full max-w-[1320px] flex-col px-6">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className="border-b border-[#E2E8F0] py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0F172A]"
              >
                <span className="text-[#0D9488]">{String(i + 1).padStart(2, "0")}</span>
                <span className="ml-2">{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
