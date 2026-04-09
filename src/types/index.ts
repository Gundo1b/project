export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;

  image: string;
  rating: number;
  reviewCount: number;
  badge?: 'New' | 'Sale' | 'Hot' | 'Limited';
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
}

export interface CartItem {
  id: number;
  name: string;
  brand: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: 'New' | 'Sale' | 'Hot' | 'Limited';
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
  quantity: number;
}

export type Category = {
  id: string;
  label: string;
  icon: string;
  count: number;
};
