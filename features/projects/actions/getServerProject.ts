import { serverFetch } from "@/components/index";
import { ProjectTypes } from "../types";

export async function getServerProject(id: string) {
  return serverFetch<ProjectTypes>({
    endpoint: `/projects/${id}`,
    method: "GET",
    title: "Project Details",
  });
}
