import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getProjectCount() {
  return clientFetch<CountTypes>({
    endpoint: `/projects/count`,
    method: "GET",
    title: "Project count",
  });
}
