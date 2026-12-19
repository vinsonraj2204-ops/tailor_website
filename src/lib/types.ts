export type Gender = 'Men' | 'Women' | 'Unisex';
export type ProductKind = 'suit' | 'shirt' | 'trouser' | 'blazer' | 'waistcoat' | 'womens';
export type Category =
  | "Men's Suits"
  | "Women's Wear"
  | "Shirts"
  | "Trousers"
  | "Occasion Wear"
  | "Blazers & Waistcoats";

export interface Product {
  id: string;
  name: string;
  category: Category;
  gender: Gender;
  kind: ProductKind;
  price: number;
  compareAt?: number;
  badge?: 'New' | 'Bestseller' | 'Limited';
  popular?: number; // 0-100 for sorting
  desc: string;
  img: string;
  alt?: string[]; // alternate gallery images
  materials: string[];
  detail: string;
}

export interface CartLine {
  key: string;
  productId: string;
  qty: number;
  unitPrice: number;
  summary: string;
}
