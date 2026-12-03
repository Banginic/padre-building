"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getProductCount } from "@/features/products/actions/getProductCount";
import { useTranslation } from "react-i18next";

function ProductCount() {
    const {t} = useTranslation('dashboard')

  const { data, isPending, isError } = useQuery({
    queryKey: ["Product"],
    queryFn: getProductCount,
  });
  const pathname = usePathname();
  if (isPending) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/products`}>
      <Card title="Visit products" className="p-4 bg-orange-600/90 hover:bg-orange-600 text-white lg:p-6 w-full lg:w-68 ">
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">{t('products')}</p>
      </Card>
    </Link>
  );
}

export default ProductCount;
