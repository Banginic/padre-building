import { APIResponse, PaginationType } from "@/models/types";

export type PhotoData = {
  photo: string;
  photoPublicId: string;
};
export interface ProjectType {
  id: string;
  projectName: string;
  description: string;
  slug: string;
  photos: PhotoData[];
  createdAt: Date;
}

export interface ProjectTypes extends APIResponse {
  data: ProjectType[] | [];
  pagination?: PaginationType;
}

export interface ProjectSearchParamsType {
  limit?: number;
  page?: number;
  category?: string;
  subcategory?: string;
  exclusion?: string;
}
