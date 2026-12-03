import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getEmployeeCount() {
  return clientFetch<CountTypes>({
    endpoint: `/employees/count`,
    method: "GET",
    title: "Employee count",
  });
}
