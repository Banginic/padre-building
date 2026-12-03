import { createPartner } from "@/features/partners/procedures/create-partner";
import { getPartners } from "@/features/partners/procedures/get-partners";
import { createContext } from "@/server/context";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getPartners(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createPartner(req, ctx);
}
