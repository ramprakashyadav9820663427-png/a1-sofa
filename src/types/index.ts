export type Language = "en" | "ne";

export interface LocalizedText {
  en: string;
  ne: string;
}

export type SofaCategorySlug =
  | "l-shape"
  | "straight"
  | "chesterfield"
  | "recliner"
  | "sofa-cum-bed"
  | "bed"
  | "chair"
  | "home-daraz"
  | "office-furniture"
  | "hospital-furniture";

export interface SofaColorOption {
  name: LocalizedText;
  hex: string;
}

export interface Sofa {
  id: string;
  slug: string;
  name: LocalizedText;
  category: SofaCategorySlug;
  shortDescription: LocalizedText;
  description: LocalizedText;
  images: string[];
  /** Null until owner provides verified starting price */
  startingPriceNpr: number | null;
  priceLabel: LocalizedText;
  fabric: LocalizedText;
  frameMaterial: LocalizedText;
  cushionType: LocalizedText;
  standardSizeInches: {
    length: number;
    depth: number;
    height: number;
    seating: string;
  };
  colors: SofaColorOption[];
  featured: boolean;
  customizable: boolean;
  inStock: boolean;
}

export type SofaShape = "straight" | "l-shape";

export interface MeasurementOrderInput {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  sofaSlug?: string;
  sofaName?: string;
  shape: SofaShape;
  lengthInches: number;
  sideLengthInches?: number; // Required when shape === "l-shape"
  depthInches: number;
  heightInches: number;
  roomLengthInches: number;
  roomWidthInches: number;
  doorWidthInches: number;
  stairsWidthInches?: number;
  fabricPreference?: string;
  colorPreference?: string;
  notes?: string;
  language: Language;
}

export interface OrderRecord extends MeasurementOrderInput {
  id: string;
  status: "pending" | "confirmed" | "in_production" | "delivered" | "cancelled";
  createdAt: string;
}