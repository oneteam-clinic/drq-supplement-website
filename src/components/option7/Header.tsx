import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";

const navLinks = [
  { to: "/option7", label: "หน้าแรก", end: true },
  { to: "/option7/products", label: "ผลิตภัณฑ์" },
  { to: "/option7/ingredients", label: "สารสำคัญ" },
  { to: "/option7/about", label: "Research" },
];

export default function Option7Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF0] bg-white">
      <div className="mx-auto flex h-[80px] w-full max-w-[1320px] items-center justify-between px-6 md:px-8">
        {/* Wordmark — Dr.Q+ */}
        <NavLink to="/option7" className="flex items-baseline gap-2.5">
          <span className="inline-flex items-baseline text-[30px] font-extrabold leading-none tracking-[-0.025em] text-[#0C1B33]">
            Dr.Q<span className="ml-[2px] text-[24px] text-[#E53935]">+</span>
          </span>
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.06em] text-[#97A0AD] sm:block">
            Supplement
          </span>
        </NavLink>

        {/* Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                [
                  "text-[15px] font-semibold transition",
                  isActive
                    ? "text-[#0C1B33]"
                    : "text-[#4A5567] hover:text-[#0C1B33]",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-[28px] left-0 right-0 h-[2px] bg-[#0C1B33]" />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Utility icons — larger, clickable */}
        <div className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            aria-label="Search"
            title="Search"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#0C1B33] transition hover:bg-[#F6F8FA] hover:text-[#4A78A8]"
          >
            <Search size={20} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Account"
            title="Account"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#0C1B33] transition hover:bg-[#F6F8FA] hover:text-[#4A78A8]"
          >
            <User size={20} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Cart"
            title="Cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-[#0C1B33] transition hover:bg-[#F6F8FA] hover:text-[#4A78A8]"
          >
            <ShoppingBag size={20} strokeWidth={2} />
            <span className="absolute right-1.5 top-1.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#0C1B33] px-1 text-[10px] font-bold text-white">
              0
            </span>
          </button>
        </div>

        <button
          type="button"
          aria-label="menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0C1B33] hover:bg-[#F6F8FA] lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E5EAF0] bg-white lg:hidden">
          <nav className="mx-auto flex w-full max-w-[1320px] flex-col px-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "border-b border-[#E5EAF0] py-4 text-[15px] font-semibold",
                    isActive ? "text-[#0C1B33]" : "text-[#4A5567]",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-4 py-4">
              <Search size={20} />
              <User size={20} />
              <ShoppingBag size={20} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
