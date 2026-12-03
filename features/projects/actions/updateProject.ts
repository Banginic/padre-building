import { serverPost } from "@/components/index";
import { ProjectTypes } from "../types";
import { EditProjectSchemaType } from "../schemas/editProjectSchema";

export async function updateProject(body: EditProjectSchemaType) {
  return serverPost<ProjectTypes>({
    endpoint: `/projects/${body.projectId}`,
    method: "PATCH",
    body,
    title: "Projects",
  });
}
