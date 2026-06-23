export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'perfumes' | 'skincare' | 'makeup' | 'deodorants' | 'gift-sets';
  price: number;
  description: string;
  image: string;
  rating: number;
  reviewsCount: number;
  ingredients?: string[];
  notes?: string[]; // Fragrance notes (e.g. Top, Heart, Base)
  size: string; // e.g., "100ml", "50ml", "15ml"
  stock: number;
  isFeatured?: boolean;
}

export interface Category {
  id: 'perfumes' | 'skincare' | 'makeup' | 'deodorants' | 'gift-sets';
  name: string;
  description: string;
  image: string;
  brands: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface User {
  email: string;
  name: string;
  vipTier: 'Silver' | 'Chrome' | 'Platinum' | 'Noir';
  points: number;
  joinedDate: string;
}
