'use client'
import AdminProjectPage from "@/features/projects/components/admin/AdminProjectPage";
import { ProjectSearchParamsType } from "@/features/projects/types";
import { use } from "react";

function Page({
  searchParams,
}: {
  searchParams: Promise<ProjectSearchParamsType>;
}) {
  const queries = use(searchParams);
  const params = {
    page: queries.page || 1,
    limit: queries.limit || 10,
    category: queries.category || "",
  };
  return <AdminProjectPage params={params} />;
}

export default Page;
