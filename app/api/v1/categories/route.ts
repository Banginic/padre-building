
import { createContext } from "@/server/context";
import { getCategories } from "@/features/categories/procedures/get-categories";
import { createCategory } from "@/features/categories/procedures/create-category";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getCategories(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createCategory(req, ctx);
}
