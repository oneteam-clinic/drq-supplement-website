/**
 * Option 7 — Real Dr.Q+ brand data overrides
 *
 * Source of truth:
 *   C:\Users\User\Desktop\Dr.Q concept & layout\research guildline\01_USE_NOW_v2_Final\
 *     - DRQ_FINAL_OWNER_LOCK_SHEET_TH.docx
 *     - DRQ_FINAL_COPY_BANK_TH.docx
 *     - DRQ_FINAL_TEAM_AW_BRIEF_TH.pptx
 *
 * Phase 1 scope:
 *   - Real product names, hero ingredients, mechanisms (claim-safe)
 *   - TFDA notification numbers
 *   - Per-SKU brand colors
 *   - NO % on Hair Serum actives (CoA pending)
 *   - NO unsafe legacy hair-growth pathway claims
 *
 * Imported separately so shared products.ts (Options 1-6) is unaffected.
 */

import type { Product } from "@/types/product";
import { products as sharedProducts } from "@/data/products";

export interface Option7Product extends Product {
  /** Short brand sub-label — "ANNU-Plus" / "Hair Serum" / "BioCaps" */
  brandLabel: string;
  /** Full official English name — "Dr.Q+ ANNU-Plus Hair Vitamin" / "Dr.Q+ Advanced Hair Serum" / "Dr.Q+ BioCaps Probiotic" */
  fullName: string;
  /** Thai consumer-facing display name */
  displayNameTH: string;
  /** TFDA registration / cosmetic notification */
  notification: {
    type: "food-supplement" | "cosmetic";
    number: string;
    /** Free-text continuance, e.g. "ออก 10 พ.ย. 2568" */
    issued?: string;
  };
  /** Hero ingredient (claim-safe — no % on serum) */
  heroIngredients: string[];
  /** Use instructions, Thai */
  howToUse: string;
  /** Recommended duration */
  duration: string;
  /** Tagline / mood line */
  taglineTH: string;
  /** Per-SKU accent color (from research README) */
  accentColor: string;
  /** Pastel/soft tint for product card image area */
  pastelColor: string;
}

/**
 * SKU whitelist — only these 3 appear in Option 7 active catalogue.
 * Slugs map to existing entries in shared products.ts so we get
 * `ingredientTable` (for ingredients page later) without duplicating data.
 */
export const option7ActiveSlugs = [
  "hair-vitamin",
  "advanced-hair-serum",
  "probiotic",
] as const;

const overrides: Record<string, Omit<Option7Product, keyof Product>> = {
  "hair-vitamin": {
    brandLabel: "ANNU-Plus",
    fullName: "Dr.Q+ ANNU-Plus Hair Vitamin",
    displayNameTH: "แอนนูพลัส วิตามินบำรุงผม",
    notification: {
      type: "food-supplement",
      number: "50-2-05959-5-0155",
      issued: "ออก 10 พ.ย. 2568",
    },
    heroIngredients: [
      "Apple Polyphenol 400 mg",
      "Albion® Z-Life™ Zinc Bisglycinate 15 mg",
      "Biotin 900 mcg",
    ],
    howToUse: "1 แคปซูล/วัน · พร้อมหรือหลังอาหาร",
    duration: "ใช้ต่อเนื่อง 3+ เดือน",
    taglineTH: "Hair from Within · วิตามินดูแลผมจากภายใน",
    accentColor: "#1E5FBC", // Royal Blue
    pastelColor: "#E8EFF8",
  },
  "advanced-hair-serum": {
    brandLabel: "Hair Serum",
    fullName: "Dr.Q+ Advanced Hair Serum",
    displayNameTH: "เซรั่มดูแลรากผม Triple-Active",
    notification: {
      type: "cosmetic",
      number: "13-1-6800034773",
      issued: "ใช้ได้ถึง 23 ต.ค. 2571",
    },
    heroIngredients: [
      "Redensyl®",
      "Procapil®",
      "with Baicapil (botanical support)",
      "Copper Tripeptide-1 (GHK-Cu)",
    ],
    howToUse: "ฉีดสเปรย์เช้า-เย็น · บริเวณเส้นผมและหนังศีรษะ",
    duration: "ใช้ต่อเนื่อง 8-12 สัปดาห์",
    taglineTH: "Triple-Active Peptide Hair Complex",
    accentColor: "#2BA8B5", // Teal
    pastelColor: "#E5F5F7",
  },
  probiotic: {
    brandLabel: "BioCaps",
    fullName: "Dr.Q+ BioCaps Probiotic",
    displayNameTH: "ไบโอแคปส์ โพรไบโอติก",
    notification: {
      type: "food-supplement",
      number: "50-2-05959-5-0157",
      issued: "ออก 14 ม.ค. 2569",
    },
    heroIngredients: [
      "Capsugel® DRcaps® (Lonza)",
      "14 strains · 4 microbe types",
      "XOS 300 mg + GOS 50 mg",
    ],
    howToUse: "2 แคปซูล/วัน · ก่อนอาหารเช้า",
    duration: "ใช้ต่อเนื่อง 30+ วัน",
    taglineTH: "Synbiotic · Gut Balance 14 Strains Daily",
    accentColor: "#7DC8E8", // Light Blue
    pastelColor: "#EAF4FB",
  },
};

/**
 * Claim-safe mechanism overrides (replaces unsafe legacy mechanism claims)
 * Source: COPY BANK + OWNER LOCK SHEET — Mechanism Headline section.
 */
const mechanismOverrides: Record<string, string[]> = {
  "hair-vitamin": [
    "Antioxidant support",
    "Mineral cofactor",
    "Keratin nutrition",
    "Multi-layer system",
  ],
  "advanced-hair-serum": [
    "Scalp care",
    "Follicle environment support",
    "Hair anchoring support",
    "Botanical support layer",
  ],
  probiotic: [
    "Delayed-release delivery",
    "Acid survival",
    "Selective feeding",
    "Microbiome balance",
  ],
};

const positioningOverrides: Record<string, { short: string; long: string }> = {
  "hair-vitamin": {
    short:
      "วิตามินบำรุงผมจากภายใน · 21+ สารอาหาร · ออกแบบเป็นระบบ 5 ชั้น",
    long:
      "ANNU-Plus เป็นวิตามินดูแลผมในแนวคิด Hair from Within — รวม Apple Polyphenol 400 mg, Albion® Z-Life™ Zinc Bisglycinate และ Biotin 900 mcg ในสูตรเดียว ออกแบบเป็นระบบ 5 ชั้น (Antioxidant · Mineral · Keratin · Vitamin · Support) เพื่อดูแลรากผมจากภายใน · ไม่ใช่ megadose marketing · ใช้ปริมาณตาม Thai FDA RDI",
  },
  "advanced-hair-serum": {
    short:
      "เซรั่มเปปไทด์ 3 ระบบ · ดูแลรากผมจากภายนอก · ฉีดเช้า-เย็น",
    long:
      "Dr.Q+ Advanced Hair Serum เซรั่มเปปไทด์ 3 ระบบ ที่รวม Redensyl®, Procapil® และ with Baicapil พร้อม Copper Tripeptide-1 (GHK-Cu) เพื่อดูแลรากผมและสภาพแวดล้อมของหนังศีรษะ · เป็นเครื่องสำอาง ไม่ใช่ยา · ผลลัพธ์ขึ้นกับแต่ละบุคคล",
  },
  probiotic: {
    short:
      "โพรไบโอติกที่ไปถึงลำไส้จริง · 14 สายพันธุ์ · Synbiotic ในแคปซูลเดียว",
    long:
      "BioCaps Probiotic ใช้ Capsugel® DRcaps® แคปซูลทนกรดจาก Lonza ช่วยดูแลให้จุลินทรีย์เดินทางถึงลำไส้เล็ก ผสานกับ 14 สายพันธุ์ครบ 4 ประเภทจุลินทรีย์ (Lactobacillus + Bifidobacterium + Bacillus + Yeast) และ Prebiotic XOS 300 mg + GOS 50 mg ในแคปซูลเดียว",
  },
};

/**
 * Returns Option 7-specific product list with real data merged in.
 * Only the 3 whitelisted SKUs appear.
 */
export function getOption7Products(): Option7Product[] {
  return option7ActiveSlugs
    .map((slug) => {
      const base = sharedProducts.find((p) => p.slug === slug);
      if (!base) return null;
      const o = overrides[slug];
      const mech = mechanismOverrides[slug];
      const pos = positioningOverrides[slug];
      return {
        ...base,
        coreMechanisms: mech,
        shortPositioning: pos.short,
        longPositioning: pos.long,
        // Strip any % from keyIngredients on serum (claim-safe)
        keyIngredients: base.keyIngredients.map((k) =>
          slug === "advanced-hair-serum"
            ? k.replace(/^\d+%\s*/, "").replace(/\s*\d+%\s*$/, "")
            : k,
        ),
        ...o,
      } as Option7Product;
    })
    .filter((p): p is Option7Product => p !== null);
}

export function getOption7ProductBySlug(
  slug: string,
): Option7Product | undefined {
  return getOption7Products().find((p) => p.slug === slug);
}

/** Coming-soon concerns (no real SKU yet) */
export const option7ComingSoonConcerns = [
  { id: "skin", thai: "ผิวและคอลลาเจน" },
  { id: "immune", thai: "ภูมิคุ้มกัน" },
  { id: "sleep", thai: "การนอน" },
] as const;

/** Mandatory disclaimer per Thai FDA */
export const option7Disclaimer =
  "ผลิตภัณฑ์เสริมอาหาร ไม่ใช่ยา ไม่มีผลในการป้องกัน บำบัด หรือรักษาโรค ผลลัพธ์ขึ้นกับแต่ละบุคคล";
