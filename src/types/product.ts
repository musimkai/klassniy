export type Category = 'lifestyle' | 'running' | 'basketball';

export interface Palette {
  upper: string;
  accent: string;
  sole: string;
  toe: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  category: Category;
  sizes: number[];
  isNew?: boolean;
  likes: number;
  high?: boolean;
  palette: Palette;
}

export interface CartItem {
  productId: string;
  size: number;
  qty: number;
}
