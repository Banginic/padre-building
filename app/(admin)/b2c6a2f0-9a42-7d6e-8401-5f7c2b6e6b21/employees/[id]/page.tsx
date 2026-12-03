'use client'

import AdminEmployeeDetailsPage from "@/features/employees/components/admin/AdminEmployeeDetailsPage";
import { use } from "react";

function Page({params}: {params: Promise<{id: string}>}) {
  const paramsId = use(params)
  return (
  <AdminEmployeeDetailsPage id={paramsId.id}/>
  )
}

export default Page