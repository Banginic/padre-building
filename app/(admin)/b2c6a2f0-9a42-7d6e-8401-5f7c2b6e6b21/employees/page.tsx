"use client";

import AdminEmployeePage from "@/features/employees/components/admin/AdminEmployeePage";
import { EmployeeSearchParamsType } from "@/features/employees/types";
import { use } from "react";

function Page({
  searchParams,
}: {
  searchParams: Promise<EmployeeSearchParamsType>;
}) {
  const queries = use(searchParams);
  const params = {
    page: queries.page || 1,
    limit: queries.limit || 12,
  };
  return <AdminEmployeePage params={params} />;
}

export default Page;
