import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCart } from "@/components/option6/CartContext";
import SearchModal from "@/components/option6/SearchModal";

const navLinks = [
  { to: "/option6", label: "หน้าแรก", end: true },
  { to: "/option6/products", label: "สินค้า" },
  { to: "/option6/blog", label: "Research" },
  { to: "/option6/about", label: "หลักการแบรนด์" },
];

export default function Option6Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F1B30]/[0.08] bg-[#FBF9F4]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between px-6">
        <NavLink to="/option6" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F1B30] to-[#3A6EA5] text-white">
            <span className="font-display text-[15px] font-semibold tracking-tight">
              Q
            </span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30]">
              Dr.Q
            </div>
            <div className="text-[10px] font-medium tracking-widerish text-[#A0958B]">
              EVERYDAY SCIENCE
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
                    : "text-[#0F1B30] hover:bg-[#0F1B30]/[0.06]",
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
            aria-label="ค้นหา"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0F1B30]/15 bg-white text-[#0F1B30] transition hover:border-[#0F1B30]/30"
          >
            <Search size={15} />
          </button>
          <button
            type="button"
            onClick={() => navigate("/option6/quiz")}
            className="rounded-full border border-[#0F1B30]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#0F1B30] transition hover:border-[#0F1B30]/30"
          >
            Goal Quiz
          </button>
          <button
            type="button"
            aria-label="ตะกร้า"
            onClick={() => navigate("/option6/cart")}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1B30] text-white transition hover:bg-[#1B2F50]"
          >
            <ShoppingBag size={15} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F5C16C] px-1 text-[10px] font-semibold text-[#0F1B30]">
                {count}
              </span>
            )}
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

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {open && (
        <div className="border-t border-[#0F1B30]/8 bg-[#FBF9F4] md:hidden">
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
