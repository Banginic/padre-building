import { serverPost } from "@/components/index";
import { ProductTypes } from "../types";

export async function createProduct(body: FormData) {
  return serverPost<ProductTypes>({
    endpoint: "/products",
    method: "POST",
    body,
    title: "Product",
  });
}
