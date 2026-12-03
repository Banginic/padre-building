import { serverFetch } from "@/components/index";
import { ProductTypes } from "../types";

export async function getServerFetchProduct(slug: string) {
  return serverFetch<ProductTypes>({
    endpoint: `/products/${slug}`,
    method: "GET",
    title: "products",
  });
}
