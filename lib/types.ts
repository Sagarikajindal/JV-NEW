export type Category = "saree" | "lehenga";

export type ProductImage = {
  url: string;
  publicId: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: Category;
  fabric: string;
  colors: string[];
  occasion: string[];
  tags: string[];
  short_description: string;
  description: string;
  care: string;
  weight: string | null;
  price_inr: number;
  price_eur: number;
  stock: number;
  featured: boolean;
  new_arrival: boolean;
  published: boolean;
  images: ProductImage[];
  created_at: string;
  updated_at: string;
};

export type ProductInput = Omit<
  Product,
  "id" | "created_at" | "updated_at"
>;

export type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category: Category;
  fabric: string;
  colors: string[] | null;
  occasion: string[] | null;
  tags: string[] | null;
  short_description: string | null;
  description: string;
  care: string | null;
  weight: string | null;
  price_inr: number;
  price_eur: number;
  stock: number;
  featured: boolean | null;
  new_arrival: boolean | null;
  published: boolean | null;
  images: ProductImage[] | null;
  created_at: string;
  updated_at: string;
};
