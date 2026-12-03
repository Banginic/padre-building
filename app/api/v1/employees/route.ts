import { createContext } from "@/server/context";
import { getEmployees } from "@/features/employees/procedures/get-employees";
import { createEmployee } from "@/features/employees/procedures/create-employee";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getEmployees(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createEmployee(req, ctx);
}
