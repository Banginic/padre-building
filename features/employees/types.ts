import { APIResponse, PaginationType } from "@/models/types";

export interface EmployeeType {
  id: string;
  name: string;
  bio: string;
  position: string;
  qualification: string;
  photo: string;
  email:string;
  createdAt: Date;
  socialLinks: { [key: string]: string }[] | [];
  phone: string;
}
export interface EmployeeTypes extends APIResponse {
  data: EmployeeType[] | [];
  pagination?: PaginationType
}

export interface EmployeeSearchParamsType {
  page?: number;
  limit?: number;
}