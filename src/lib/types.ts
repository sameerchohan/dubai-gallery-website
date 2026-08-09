export type Category =
  | "Oud"
  | "Floral"
  | "Fresh"
  | "Oriental"
  | "Woody"
  | "Musk"
  | "Citrus"
  | "Gourmand";

export type Gender = "Men" | "Women" | "Unisex";

export type Concentration =
  | "Parfum"
  | "Eau de Parfum"
  | "Eau de Toilette"
  | "Attar Oil";

export interface SizeOption {
  ml: number;
  price: number;
  /** Manufacturer's suggested retail price, for showing savings. */
  compareAt?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  house: "arabian" | "niche" | "designer";
  category: Category;
  gender: Gender;
  concentration: Concentration;
  description: string;
  story: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  sizes: SizeOption[];
  image: string;
  hoverImage: string;
  rating: number;
  reviewCount: number;
  stock: number;
  featured?: boolean;
  badge?: "Bestseller" | "New Arrival" | "Exclusive" | "Limited";
  collection: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  ml: number;
  price: number;
  qty: number;
}

export interface CollectionInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
}
