"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getTestimonialCount } from "@/features/testimonials/actions/getTestimonialCount";
import { useTranslation } from "react-i18next";

function TestimonialCount() {
    const {t} = useTranslation('dashboard')

  const { data, isPending, isError } = useQuery({
    queryKey: ["Testimonial"],
    queryFn: getTestimonialCount,
  });
  const pathname = usePathname();
  if (isPending) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/testimonials`}>
      <Card title="Visit jobs" className="p-4 bg-yellow-600/90 hover:bg-yellow-600 text-white lg:p-6 w-full lg:w-68 flex-1">
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">{t('testimonials')}</p>
      </Card>
    </Link>
  );
}

export default TestimonialCount;
