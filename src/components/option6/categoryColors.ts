import type { Product } from "@/types/product";

export interface CategoryAccent {
  /** Tailwind gradient from-class for soft pastel BG */
  bgFrom: string;
  /** Raw pastel hex */
  pastel: string;
  /** Stronger ink/accent hex */
  ink: string;
  /** Tailwind classes for chip/badge */
  chip: string;
  /** Slightly darker pastel for active hover/border */
  border: string;
  /** Friendly short label */
  label: string;
}

export const categoryAccent: Record<Product["category"], CategoryAccent> = {
  Hair: {
    bgFrom: "from-[#EAF1FA]",
    pastel: "#EAF1FA",
    ink: "#3A6EA5",
    chip: "bg-[#EAF1FA] text-[#1F4677]",
    border: "#7AA9D8",
    label: "เส้นผม",
  },
  Gut: {
    bgFrom: "from-[#E6EFE8]",
    pastel: "#E6EFE8",
    ink: "#5A8A6B",
    chip: "bg-[#E6EFE8] text-[#2E5A3F]",
    border: "#A8C5B5",
    label: "ลำไส้",
  },
  Topical: {
    bgFrom: "from-[#F0E9F4]",
    pastel: "#F0E9F4",
    ink: "#7A6BA0",
    chip: "bg-[#F0E9F4] text-[#4A3A6B]",
    border: "#A89AC0",
    label: "Topical",
  },
  Skin: {
    bgFrom: "from-[#F5E9F0]",
    pastel: "#F5E9F0",
    ink: "#C089A8",
    chip: "bg-[#F5E9F0] text-[#76456A]",
    border: "#D9A9C2",
    label: "ผิว",
  },
  Sleep: {
    bgFrom: "from-[#E8E4F0]",
    pastel: "#E8E4F0",
    ink: "#7A6BA0",
    chip: "bg-[#E8E4F0] text-[#3D365C]",
    border: "#A89AC0",
    label: "นอน",
  },
  Immune: {
    bgFrom: "from-[#E6F2EA]",
    pastel: "#E6F2EA",
    ink: "#5A8A6B",
    chip: "bg-[#E6F2EA] text-[#2E5A3F]",
    border: "#A8C5B5",
    label: "ภูมิ",
  },
};

/** Filter chip ID → category key. Returns null for "all" */
export function categoryFromFilterId(
  id: string,
): Product["category"] | null {
  if (id === "all") return null;
  return id as Product["category"];
}
