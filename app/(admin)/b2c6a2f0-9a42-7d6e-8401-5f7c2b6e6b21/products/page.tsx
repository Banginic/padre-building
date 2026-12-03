"use client";

import AdminProductPage from "@/features/products/components/admin/AdminProductPage";
import { ProductSearchParamsType } from "@/features/products/types";
import { use } from "react";

function Page({
  searchParams,
}: {
  searchParams: Promise<ProductSearchParamsType>;
}) {
  const queries = use(searchParams);
  const params = {
    page: queries.page || 1,
    limit: queries.limit || 10,
    search: queries.search || "",
    category: queries.category || "",
    isActive: queries.isActive || "",
    inStock: queries.inStock || "",
  };
  return <AdminProductPage params={params} />;
}

export default Page;
