

import { createContext } from "@/server/context";
import { getprojects } from "@/features/projects/procedures/get-projects";
import { createProject } from "@/features/projects/procedures/create-project";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getprojects(req, ctx);
}


export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createProject(req, ctx);
}



