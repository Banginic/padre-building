import { APIResponse } from "@/models/types";

export interface GalleryType {
  id: string;
  photo: string;
  height: string;
}

export interface GalleryTypes extends APIResponse {
  data: GalleryType[] | [];
}
