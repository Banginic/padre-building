import { createContext } from "@/server/context";
import { getTotalProducts } from "@/features/products/procedures/get-total-products";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalProducts(req, ctx);
}

