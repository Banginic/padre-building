import { serverFetch } from "@/components/index";
import { EmployeeSearchParamsType, EmployeeTypes } from "../types";

export async function getServerEmployees(
  searchParams: EmployeeSearchParamsType,
) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return serverFetch<EmployeeTypes>({
    endpoint: "/employees",
    params: `&${params.toString()}`,
    method: "GET",
    title: "Employees",
  });
}
