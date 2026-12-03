import { createContext } from "@/server/context";
import { getGalleries } from "@/features/gallery/procedures/get-galleries";
import { createGallery } from "@/features/gallery/procedures/create-gallery";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getGalleries(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createGallery(req, ctx);
}
