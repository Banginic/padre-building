import { getTotalPartners } from "@/features/partners/procedures/get-total-partners";
import { createContext } from "@/server/context";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalPartners(req, ctx);
}

