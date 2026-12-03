import { serverPost } from "@/components/index";
import { ProductTypes } from "../types";
import { ProductBackendEditSchemaType } from "../schemas/productEditSchema";

export async function updateProduct(body: ProductBackendEditSchemaType, ) {
  return serverPost<ProductTypes>({
    endpoint: `/products/${body.productId}`,
    method: "PATCH",
    body,
    title: "Product",
  });
}
