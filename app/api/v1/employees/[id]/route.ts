import { deleteEmployee } from "@/features/employees/procedures/delete-employee";
import { getEmployee } from "@/features/employees/procedures/get-employee";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return getEmployee(req, ctx, paramsId);
}

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteEmployee(req, ctx, paramsId);
}

//  ------------------------------------------------------
// export async function PATCH(
//   req: Request,
//   { params }: { params: Promise<{ id: string }> },
// ) {
//   const paramsId = await params;
//   const ctx = await createContext(req);
//   return updateCustomer(req, ctx, paramsId);
// }
