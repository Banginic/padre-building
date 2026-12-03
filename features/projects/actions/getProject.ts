import { clientFetch } from "@/components/index";
import { ProjectTypes } from "../types";

export async function getProject(id: string) {
  return clientFetch<ProjectTypes>({
    endpoint: `/projects/${id}`,
    method: "GET",
    title: "Project Details",
  });
}
