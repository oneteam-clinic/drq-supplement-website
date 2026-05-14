import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "@/data/brand";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-silver-200/80 bg-bone-50/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                [
                  "rounded-full px-4 py-2 text-sm transition",
                  isActive
                    ? "bg-ink-900 text-bone-50"
                    : "text-ink-700 hover:bg-ink-900/[0.04]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-ink-900/15 px-4 py-2 text-sm text-ink-900 transition hover:bg-ink-900/[0.03] md:inline-flex"
          >
            <ShoppingBag size={16} />
            ตะกร้า
          </button>
          <button
            type="button"
            aria-label="เมนู"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-silver-200 bg-bone-50 md:hidden">
          <nav className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-3 text-sm",
                    isActive
                      ? "bg-ink-900 text-bone-50"
                      : "text-ink-700 hover:bg-ink-900/[0.04]",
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
