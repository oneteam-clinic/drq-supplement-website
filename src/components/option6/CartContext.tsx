import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as allProducts } from "@/data/products";

export interface CartItem {
  slug: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  addBundle: (slugs: string[]) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  hasItem: (slug: string) => boolean;
}

const CartCtx = createContext<CartState | null>(null);
const STORAGE_KEY = "drq.option6.cart";
const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_FEE = 60;

function priceFromString(price?: string): number {
  if (!price) return 0;
  const n = parseInt(price.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(n) ? 0 : n;
}

export function Option6CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load (once)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw !== "[]") {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      } else {
        // Seed sample items so cart badge has number on first visit
        setItems([
          { slug: "hair-vitamin", qty: 1 },
          { slug: "probiotic", qty: 1 },
        ]);
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  // Persist (only after initial load — avoids StrictMode wiping seed)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, loaded]);

  const add = useCallback((slug: string, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, { slug, qty }];
    });
  }, []);

  const addBundle = useCallback((slugs: string[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const slug of slugs) {
        const existing = next.find((i) => i.slug === slug);
        if (existing) existing.qty += 1;
        else next.push({ slug, qty: 1 });
      }
      return next;
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.slug !== slug)
        : prev.map((i) => (i.slug === slug ? { ...i, qty } : i)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const hasItem = useCallback(
    (slug: string) => items.some((i) => i.slug === slug),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const p = allProducts.find((x) => x.slug === item.slug);
        return sum + priceFromString(p?.price) * item.qty;
      }, 0),
    [items],
  );

  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  const value: CartState = {
    items,
    count,
    subtotal,
    shipping,
    total,
    add,
    addBundle,
    remove,
    setQty,
    clear,
    hasItem,
  };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within Option6CartProvider");
  return ctx;
}

export function formatTHB(n: number) {
  return `฿${n.toLocaleString("th-TH")}`;
}

export { priceFromString };
