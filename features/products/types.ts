import { APIResponse, PaginationType } from "@/models/types";

export interface ProductType {
  id: string;
  slug: string;
  name: string;
  category: string;
  photo: string;
  price: number;
  inStock: boolean;
  isActive: boolean;
  description: string;
  batch: string;
  manufactureDate: string;
  expiryDate: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductTypes extends APIResponse {
  data: ProductType[] | [];
  pagination?: PaginationType;
}

export interface ProductSearchParamsType {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  isActive?: string;
  inStock?: string;
}
