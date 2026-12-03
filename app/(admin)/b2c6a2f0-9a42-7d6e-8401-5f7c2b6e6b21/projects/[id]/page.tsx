"use client";
import AdminProjectDetailsPage from "@/features/projects/components/admin/AdminProjectDetailsPage";
import { use } from "react";

function Page({ params }: { params: Promise<{ id: string }> }) {
  const paramsId = use(params);
  return <AdminProjectDetailsPage id={paramsId.id} />;
}

export default Page;
