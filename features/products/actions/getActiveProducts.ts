import { clientFetch } from "@/components/index";
import { ProductSearchParamsType, ProductTypes } from "../types";

export async function getActiveProducts(searchParams: ProductSearchParamsType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<ProductTypes>({
    endpoint: "/products",
    params: `&${params.toString()}`,
    method: "GET",
    title: "products",
  });
}
