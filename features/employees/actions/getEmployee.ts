import { clientFetch } from "@/components/index";
import { EmployeeTypes } from "../types";

export async function getEmployee(id: string) {
  return clientFetch<EmployeeTypes>({
    endpoint: `/employees/${id}`,
    method: "GET",
    title: "Employee details",
  });
}
