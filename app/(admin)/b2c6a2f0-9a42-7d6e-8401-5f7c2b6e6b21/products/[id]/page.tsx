"use client";
import AdminProductDetailsPage from "@/features/products/components/admin/AdminProductDetailsPage";
import { use } from "react";

function Page({ params }: { params: Promise<{ id: string }> }) {
  const paramsId = use(params);
  return <AdminProductDetailsPage id={paramsId.id} />;
}

export default Page;
