export interface ProductsResponse {
  data: Product[];
  meta: Meta;
}

export interface Product {
  id: number;
  attributes: ProductAttributes;
}

export interface ProductAttributes {
  title: string;
  company: string;
  description: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  category: string;
  image: string;
  price: string;
  shipping: boolean;
  colors: string[];
}

export interface Meta {
  pagination: Pagination;
  categories: string[];
  companies: string[];
}

export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface SingleProduct {
  data: Product;
}
