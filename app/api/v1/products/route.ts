import { createContext } from "@/server/context";
import { createProduct } from "@/features/products/procedures/create-product";
import { getProducts } from "@/features/products/procedures/get-products";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getProducts(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createProduct(req, ctx);
}
