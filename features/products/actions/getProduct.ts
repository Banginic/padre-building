import { clientFetch } from "@/components/index";
import { ProductTypes } from "../types";

export async function getProduct(id: string) {
  return clientFetch<ProductTypes>({
    endpoint: `/products/${id}`,
    method: "GET",
    title: "product details",
  });
}
