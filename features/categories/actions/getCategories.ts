import { clientFetch } from "@/components/index";
import { CategoryTypes } from "../types";

export async function getCategories() {
  return clientFetch<CategoryTypes>({
    endpoint: "/categories",
    title: "Categories",
    method: "GET",
  });
}
