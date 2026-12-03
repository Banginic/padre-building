import { createContext } from "@/server/context";
import { getTotalEmployees } from "@/features/employees/procedures/get-total-employee";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalEmployees(req, ctx);
}

