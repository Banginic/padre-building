import { serverFetch } from "@/components/index";
import { ProjectSearchParamsType, ProjectTypes } from "../types";

export async function getServerProjects(searchParams: ProjectSearchParamsType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return await serverFetch<ProjectTypes>({
    endpoint: "/projects",
    params: `&${params.toString()}`,
    title: "Projects",
    method: "GET",
  });
}
