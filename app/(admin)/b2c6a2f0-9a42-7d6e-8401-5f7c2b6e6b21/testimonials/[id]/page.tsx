"use client";

import AdminTestimonialDetailsPage from "@/features/testimonials/components/admin/AdminTestimonialDetailsPage";
import { use } from "react";

function Page({ params }: { params: Promise<{ id: string }> }) {
  const paramsId = use(params);
  return <AdminTestimonialDetailsPage id={paramsId.id} />;
}

export default Page;
