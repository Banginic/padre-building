
import { deletePartner } from "@/features/partners/procedures/delete-partner";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deletePartner(req, ctx, paramsId);
}
