import { clientFetch } from "@/components/index";
import { GalleryTypes } from "../types";

export async function getGalleries() {
  return clientFetch<GalleryTypes>({
    endpoint: "/galleries",
    method: "GET",
    title: "Photo",
  });
}
