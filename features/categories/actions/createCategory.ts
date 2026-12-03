import { serverPost } from "@/components/index";
import { CategoryTypes } from "../types";
import { CategorySchemaType } from "../schemas/categorySchema";

export async function createCategory(body: CategorySchemaType) {
  return serverPost<CategoryTypes>({
    endpoint: "/categories",
    method: "POST",
    body,
    title: "Categories",
  });
}
