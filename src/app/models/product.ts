export interface ProductAttribute {
  key: string;
  value: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  images?: string[];
  attributes?: ProductAttribute[];
  category?: string;
  sortOrder?: number;
}
