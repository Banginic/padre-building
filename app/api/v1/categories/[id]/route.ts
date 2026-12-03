
import { deleteCategory } from "@/features/categories/procedures/delete-category";
import { createContext } from "@/server/context";


//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteCategory(req, ctx, paramsId);
}
