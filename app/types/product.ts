export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  colors?: string[];
  tags?: string[];
  features?: string[];
  benefits?: string[];
  ingredients?: string;
  howToUse?: string;
  weight?: string;
  dimensions?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

