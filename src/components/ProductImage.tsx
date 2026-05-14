import type { Product } from "@/types/product";

interface ProductImageProps {
  name: string;
  category: Product["category"];
  size?: "sm" | "md" | "lg";
}

const palette: Record<Product["category"], { from: string; to: string; accent: string }> = {
  Hair: { from: "#E5ECF4", to: "#F4F7FB", accent: "#274F7E" },
  Gut: { from: "#EFEDE6", to: "#F7F6F2", accent: "#274F7E" },
  Topical: { from: "#E2DFD6", to: "#F4F7FB", accent: "#0B1F3A" },
  Skin: { from: "#F0EAF4", to: "#F7F2F8", accent: "#4A3A6B" },
  Sleep: { from: "#E8E4F0", to: "#F4F1F8", accent: "#3D365C" },
  Immune: { from: "#E6EFE8", to: "#F2F7F2", accent: "#2E5A3F" },
};

export default function ProductImage({ name, category, size = "md" }: ProductImageProps) {
  const c = palette[category];
  const dims =
    size === "sm" ? "h-40" : size === "lg" ? "aspect-[4/5]" : "aspect-[5/6]";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-silver-200 ${dims}`}
      style={{ background: `linear-gradient(160deg, ${c.from}, ${c.to})` }}
      aria-label={`Product mockup: ${name}`}
    >
      <div className="absolute inset-0 grain opacity-60" />
      {/* Bottle silhouette */}
      <svg
        viewBox="0 0 240 320"
        className="absolute left-1/2 top-1/2 h-[78%] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        <defs>
          <linearGradient id={`g-${category}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCFCFB" />
            <stop offset="100%" stopColor="#ECEEF1" />
          </linearGradient>
        </defs>
        <rect x="78" y="14" width="84" height="34" rx="6" fill={c.accent} opacity="0.85" />
        <rect x="92" y="48" width="56" height="14" rx="3" fill={c.accent} opacity="0.55" />
        <rect
          x="56"
          y="62"
          width="128"
          height="232"
          rx="20"
          fill={`url(#g-${category})`}
          stroke={c.accent}
          strokeOpacity="0.18"
        />
        <rect x="74" y="118" width="92" height="3" fill={c.accent} opacity="0.25" />
        <rect x="74" y="132" width="64" height="3" fill={c.accent} opacity="0.18" />
        <text
          x="120"
          y="168"
          textAnchor="middle"
          fontFamily="Inter, system-ui"
          fontWeight="600"
          fontSize="22"
          fill={c.accent}
          letterSpacing="0.5"
        >
          Dr.Q
        </text>
        <text
          x="120"
          y="192"
          textAnchor="middle"
          fontFamily="Inter, system-ui"
          fontWeight="500"
          fontSize="9"
          fill={c.accent}
          opacity="0.6"
          letterSpacing="2"
        >
          {category.toUpperCase()}
        </text>
        <rect x="74" y="244" width="92" height="2" fill={c.accent} opacity="0.15" />
        <rect x="74" y="252" width="48" height="2" fill={c.accent} opacity="0.12" />
      </svg>
    </div>
  );
}
