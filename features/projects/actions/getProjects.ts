import { clientFetch } from "@/components/index";
import { ProjectSearchParamsType, ProjectTypes } from "../types";

export async function getProjects(searchParams: ProjectSearchParamsType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return await clientFetch<ProjectTypes>({
    endpoint: "/projects",
    params: `&${params.toString()}`,
    title: "Projects",
    method: "GET",
  });
}
