export type ProductCategory = "computers" | "phones" | "accessories";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  inStock: boolean;
  description?: string;
}