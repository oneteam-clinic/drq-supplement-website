export type EvidenceLevel = "Strong" | "Moderate" | "Emerging";

export type DosePolicy =
  | "Clinical-dose"
  | "Effective-dose"
  | "Carrier-dose"
  | "Co-factor";

export interface Ingredient {
  name: string;
  dose?: string;
  mechanism: string;
  evidence: EvidenceLevel;
  dosePolicy: DosePolicy;
  perceptionRole: string;
}

export interface MechanismNode {
  id: string;
  label: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Product {
  slug: string;
  name: string;
  category: "Hair" | "Gut" | "Topical" | "Skin" | "Sleep" | "Immune";
  shortPositioning: string;
  longPositioning: string;
  coreMechanisms: string[];
  keyIngredients: string[];
  ingredientTable: Ingredient[];
  mechanismMap: MechanismNode[];
  whoIsThisFor: string[];
  doseIntegrity: string;
  faq: FaqItem[];
  price: string;
  servingFormat: string;
  claimStyle: string;
  badge?: string;
}
