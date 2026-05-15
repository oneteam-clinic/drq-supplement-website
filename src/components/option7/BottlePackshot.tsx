import type { Option7Product } from "@/data/option7-overrides";

interface Props {
  product: Option7Product;
  /** display size — affects bottle width as % of container */
  size?: "sm" | "md" | "lg";
  /** show product name on label */
  showName?: boolean;
}

/**
 * Packshot-style bottle SVG with SKU-colored label band.
 * Designed to look commercial (label, shadow) — not blank medical bottle.
 */
export default function Option7BottlePackshot({
  product,
  size = "md",
  showName = true,
}: Props) {
  const accent = product.accentColor;
  const widthClass =
    size === "sm" ? "h-[70%]" : size === "lg" ? "h-[88%]" : "h-[80%]";

  // Determine bottle shape based on category (capsule bottle vs spray bottle)
  const isSpray = product.category === "Topical";

  return (
    <svg
      viewBox="0 0 240 320"
      className={`absolute left-1/2 top-1/2 ${widthClass} -translate-x-1/2 -translate-y-1/2`}
      aria-label={`${product.brandLabel} packshot`}
    >
      <defs>
        {/* Bottle gradient — subtle white-to-light */}
        <linearGradient id={`bottle-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F6F8FA" />
        </linearGradient>
        {/* Label gradient — SKU color depth */}
        <linearGradient id={`label-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.85" />
        </linearGradient>
        {/* Shadow */}
        <radialGradient id={`shadow-${product.slug}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0C1B33" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0C1B33" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Drop shadow under bottle */}
      <ellipse
        cx="120"
        cy="296"
        rx="64"
        ry="6"
        fill={`url(#shadow-${product.slug})`}
      />

      {isSpray ? (
        <>
          {/* SPRAY BOTTLE shape */}
          {/* Trigger / spray head */}
          <rect x="92" y="14" width="56" height="28" rx="3" fill="#0C1B33" />
          <rect x="98" y="42" width="44" height="8" fill="#0C1B33" opacity="0.85" />

          {/* Body — slimmer rectangle */}
          <rect
            x="66"
            y="50"
            width="108"
            height="234"
            rx="6"
            fill={`url(#bottle-${product.slug})`}
            stroke="#0C1B33"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Top label band thin */}
          <rect
            x="66"
            y="74"
            width="108"
            height="14"
            fill={`url(#label-${product.slug})`}
          />
          <text
            x="120"
            y="84"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="700"
            fontSize="8"
            letterSpacing="0.4"
            fill="white"
          >
            SERUM
          </text>

          {/* Main label area */}
          <rect
            x="66"
            y="120"
            width="108"
            height="100"
            fill="white"
          />

          {/* Brand */}
          <text
            x="115"
            y="160"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="800"
            fontSize="22"
            fill="#0C1B33"
            letterSpacing="-0.5"
          >
            Dr.Q
          </text>
          <text
            x="142"
            y="160"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="800"
            fontSize="16"
            fill="#E53935"
          >
            +
          </text>

          {/* Product name — show on label */}
          {showName && (
            <text
              x="120"
              y="186"
              textAnchor="middle"
              fontFamily="Inter"
              fontWeight="700"
              fontSize="8"
              letterSpacing="0.6"
              fill={accent}
            >
              {product.brandLabel.toUpperCase()}
            </text>
          )}
          <text
            x="120"
            y="200"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="500"
            fontSize="6"
            letterSpacing="0.4"
            fill="#0C1B33"
            opacity="0.65"
          >
            TRIPLE-ACTIVE PEPTIDE
          </text>

          {/* Bottom band */}
          <rect
            x="66"
            y="232"
            width="108"
            height="14"
            fill={`url(#label-${product.slug})`}
            opacity="0.85"
          />
          <text
            x="120"
            y="242"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="600"
            fontSize="6.5"
            letterSpacing="0.5"
            fill="white"
          >
            HAIR COMPLEX · 30 ML
          </text>
        </>
      ) : (
        <>
          {/* CAPSULE BOTTLE — rounder, wider */}
          {/* Cap */}
          <rect x="78" y="14" width="84" height="26" rx="3" fill="#0C1B33" />
          <rect x="76" y="40" width="88" height="6" fill="#0C1B33" opacity="0.85" />

          {/* Body */}
          <rect
            x="56"
            y="46"
            width="128"
            height="240"
            rx="10"
            fill={`url(#bottle-${product.slug})`}
            stroke="#0C1B33"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Highlight on bottle edge — subtle */}
          <rect
            x="62"
            y="50"
            width="4"
            height="232"
            rx="2"
            fill="white"
            opacity="0.7"
          />

          {/* SKU color top band */}
          <rect
            x="56"
            y="84"
            width="128"
            height="18"
            fill={`url(#label-${product.slug})`}
          />
          <text
            x="120"
            y="96"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="700"
            fontSize="9"
            letterSpacing="0.6"
            fill="white"
          >
            {product.category === "Hair" ? "HAIR VITAMIN" : "PROBIOTIC"}
          </text>

          {/* Main label */}
          <rect x="56" y="130" width="128" height="110" fill="white" />

          {/* Brand */}
          <text
            x="113"
            y="172"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="800"
            fontSize="26"
            fill="#0C1B33"
            letterSpacing="-0.5"
          >
            Dr.Q
          </text>
          <text
            x="146"
            y="172"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="800"
            fontSize="18"
            fill="#E53935"
          >
            +
          </text>

          {/* Brand label */}
          {showName && (
            <text
              x="120"
              y="198"
              textAnchor="middle"
              fontFamily="Inter"
              fontWeight="700"
              fontSize="11"
              letterSpacing="0.6"
              fill={accent}
            >
              {product.brandLabel.toUpperCase()}
            </text>
          )}

          {/* Sub tagline */}
          <text
            x="120"
            y="214"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="500"
            fontSize="7"
            letterSpacing="0.4"
            fill="#0C1B33"
            opacity="0.65"
          >
            {product.category === "Hair"
              ? "HAIR FROM WITHIN"
              : "GUT BALANCE DAILY"}
          </text>

          {/* Bottom band */}
          <rect
            x="56"
            y="252"
            width="128"
            height="18"
            fill={`url(#label-${product.slug})`}
            opacity="0.85"
          />
          <text
            x="120"
            y="264"
            textAnchor="middle"
            fontFamily="Inter"
            fontWeight="600"
            fontSize="7"
            letterSpacing="0.5"
            fill="white"
          >
            30 CAPSULES · DOCTOR-FORMULATED
          </text>
        </>
      )}
    </svg>
  );
}
