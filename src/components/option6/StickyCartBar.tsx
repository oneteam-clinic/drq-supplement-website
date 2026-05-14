import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/components/option6/CartContext";

interface Props {
  product: Product;
}

export default function Option6StickyCartBar({ product }: Props) {
  const [visible, setVisible] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { add } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => {
      const trigger = window.innerHeight * 0.6;
      setVisible(window.scrollY > trigger);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function handleAdd() {
    add(product.slug);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  function handleBuy() {
    add(product.slug);
    navigate("/option6/cart");
  }

  return (
    <div
      className={[
        "fixed inset-x-0 bottom-0 z-30 transform transition-all duration-300 md:hidden",
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      ].join(" ")}
    >
      <div className="border-t border-[#0F1B30]/10 bg-white/95 px-4 py-3 backdrop-blur-md shadow-[0_-8px_32px_rgba(15,27,48,0.10)]">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-medium text-[#0F1B30]">
              {product.name}
            </div>
            <div className="font-display text-[18px] font-semibold tracking-tightish text-[#0F1B30]">
              {product.price}
            </div>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={[
              "rounded-full border px-4 py-2.5 text-[12px] font-medium transition",
              justAdded
                ? "border-[#5A8A6B] bg-[#E6EFE8] text-[#2E5A3F]"
                : "border-[#0F1B30]/15 bg-white text-[#0F1B30]",
            ].join(" ")}
          >
            {justAdded ? (
              <span className="inline-flex items-center gap-1">
                <Check size={13} />
                เพิ่มแล้ว
              </span>
            ) : (
              "เพิ่มลงตะกร้า"
            )}
          </button>
          <button
            type="button"
            onClick={handleBuy}
            className="inline-flex items-center gap-1 rounded-full bg-[#0F1B30] px-4 py-2.5 text-[12px] font-medium text-white"
          >
            ซื้อเลย
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
