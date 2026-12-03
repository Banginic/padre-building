import { APIResponse } from "@/models/types";

export interface PartnerType {
  id: string;
  name: string;
  photo: string;
  createdAt: Date;
}

export interface PartnerTypes extends APIResponse {
  data: PartnerType[] | [];
}
