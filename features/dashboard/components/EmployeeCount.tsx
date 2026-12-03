"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getEmployeeCount } from "@/features/employees/actions/getEmployeeCount";
import { useTranslation } from "react-i18next";

function EmployeeCount() {
    const {t} = useTranslation('dashboard')

  const { data, isPending, isError } = useQuery({
    queryKey: ["Employee"],
    queryFn: getEmployeeCount,
  });
  const pathname = usePathname();
  if (isPending) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/employees`}>
      <Card title="Visit employees" className="p-4 bg-emerald-600/90 hover:bg-emerald-600 text-white lg:p-6 w-full lg:w-68 ">
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">{t('employees')}</p>
      </Card>
    </Link>
  );
}

export default EmployeeCount;
