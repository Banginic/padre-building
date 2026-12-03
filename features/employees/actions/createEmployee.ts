import { serverPost } from "@/components/index";
import { EmployeeTypes, } from "../types";


export async function createEmployee(body: FormData) {

  return serverPost<EmployeeTypes>({
    endpoint: "/employees",
    method: "POST",
    body,
    title: "Employees",
  });
}
