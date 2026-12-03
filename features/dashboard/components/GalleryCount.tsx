"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getGalleryCount } from "@/features/gallery/actions/getGalleryCount";
import { useTranslation } from "react-i18next";

function GalleryCount() {
    const {t} = useTranslation('dashboard')

  const { data, isPending, isError } = useQuery({
    queryKey: ["Gallery"],
    queryFn: getGalleryCount,
  });
  const pathname = usePathname();
  if (isPending) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/gallery`}>
      <Card title="Visit products" className="p-4 bg-red-600/90 hover:bg-red-600 text-white lg:p-6 w-full lg:w-68 ">
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">{t('photos')}</p>
      </Card>
    </Link>
  );
}

export default GalleryCount;
