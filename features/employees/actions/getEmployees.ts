import { clientFetch } from "@/components/index";
import { EmployeeSearchParamsType, EmployeeTypes } from "../types";

export async function getEmployees(searchParams: EmployeeSearchParamsType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<EmployeeTypes>({
    endpoint: "/employees",
    params: `&${params.toString()}`,
    method: "GET",
    title: "Employees",
  });
}
