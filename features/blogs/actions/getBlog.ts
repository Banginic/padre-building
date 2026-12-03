import { clientFetch } from "@/components/index";
import { BlogTypes } from "../types";

export async function getBlog(slug: string) {
  return clientFetch<BlogTypes>({
    endpoint: `/blogs/${slug}`,
    method: "GET",
    title: "Blog details",
  });
}
