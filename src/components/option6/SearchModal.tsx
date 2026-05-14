import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: Props) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const term = q.trim().toLowerCase();
  const productMatches = useMemo(() => {
    if (!term) return products.slice(0, 4);
    return products
      .filter((p) =>
        [
          p.name,
          p.shortPositioning,
          p.category,
          ...p.coreMechanisms,
          ...p.keyIngredients,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 6);
  }, [term]);

  const articleMatches = useMemo(() => {
    if (!term) return blogPosts.slice(0, 3);
    return blogPosts
      .filter((p) =>
        [p.title, p.excerpt, p.category].join(" ").toLowerCase().includes(term),
      )
      .slice(0, 5);
  }, [term]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-[#0F1B30]/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 mx-auto mt-24 w-full max-w-[680px] px-4">
        <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_30px_80px_rgba(15,27,48,0.25)]">
          <div className="flex items-center gap-3 border-b border-[#0F1B30]/8 bg-[#FBF9F4] px-5 py-4">
            <Search size={18} className="text-[#3A6EA5]" />
            <input
              ref={inputRef}
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ค้นหาสินค้า, mechanism, หรือบทความ…"
              className="flex-1 bg-transparent text-[15px] text-[#0F1B30] outline-none placeholder:text-[#5C5147]/60"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิด"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0F1B30]/15 text-[#0F1B30] transition hover:border-[#0F1B30]/30"
            >
              <X size={14} />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-5">
            <div className="text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
              {term ? "สินค้าที่ตรงกับคำค้น" : "สินค้าแนะนำ"}
            </div>
            <ul className="mt-2 space-y-1.5">
              {productMatches.length === 0 && (
                <li className="px-2 py-3 text-[13px] text-[#5C5147]">
                  ไม่พบสินค้าตรงคำค้น
                </li>
              )}
              {productMatches.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/option6/products/${p.slug}`}
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-2xl px-3 py-2.5 transition hover:bg-[#FBF9F4]"
                  >
                    <div>
                      <div className="font-display text-[14px] font-semibold tracking-tightish text-[#0F1B30]">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-[#5C5147]">
                        {p.category} · {p.shortPositioning.slice(0, 60)}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#5C5147] transition group-hover:text-[#3A6EA5]"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
              บทความ
            </div>
            <ul className="mt-2 space-y-1.5">
              {articleMatches.length === 0 && (
                <li className="px-2 py-3 text-[13px] text-[#5C5147]">
                  ไม่พบบทความตรงคำค้น
                </li>
              )}
              {articleMatches.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/option6/blog/${p.slug}`}
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-2xl px-3 py-2.5 transition hover:bg-[#FBF9F4]"
                  >
                    <div>
                      <div className="font-display text-[14px] font-semibold tracking-tightish text-[#0F1B30]">
                        {p.title}
                      </div>
                      <div className="text-[11px] text-[#5C5147]">
                        {p.category} · {p.readingMinutes} min
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#5C5147] transition group-hover:text-[#3A6EA5]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-[#0F1B30]/8 bg-[#FBF9F4] px-5 py-2.5 text-[10px] font-medium uppercase tracking-widerish text-[#A0958B]">
            <span>↵ enter เพื่อเปิด · esc เพื่อปิด</span>
            <span>Dr.Q Search</span>
          </div>
        </div>
      </div>
    </div>
  );
}
