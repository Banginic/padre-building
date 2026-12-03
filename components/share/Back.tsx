"use client";

import { Button } from "../ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

interface Props {
  link?: string;
  name?: string;
}

function Back({ link, name }: Props) {
  const router = useRouter();
  const { t } = useTranslation("components");

  return (
    <Button
      onClick={() => router.back()}
      variant={"ghost"}
      className="absolute text-sm gap-1 mx-2 px-5 py-4  z-50 top-[13.5dvh] lg:top-[23.5dvh]  left-0 lg:left-[6vw]
         rounded-md h-6 lg:gap-1 items-center cursor-pointer"
    >
      <ChevronLeft />
      <span className=" hidden lg:inline">{t("back")}</span>
    </Button>
  );
}

export default Back;
