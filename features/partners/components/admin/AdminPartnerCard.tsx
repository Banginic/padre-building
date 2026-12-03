import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { PartnerType } from "../../types";
import Image from "next/image";
import { useTranslation } from "react-i18next";

function AdminPartnerCard({ partner }: { partner: PartnerType }) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);
  const {t} = useTranslation('partners')

  return (
    <Card className="w-[96%] group rounded-2xl mx-auto max-w-100 p-4 lg:p-4 flex justify-between items-end">
     <div className="flex flex-col justify-center ">
       <div className="size-12  relative rounded-lg overflow-hidden">
        <Image
          src={partner.photo}
          alt={"photo partner"}
          fill
          className="object-cover w-full h-full lg:grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      </div>
      <p className=" group-hover:text-accent mt-1">{partner.name}</p>
     </div>
      <div className=" mt-2 flex justify-end items-end">
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/partners/${partner.id}`,
              method: "DELETE",
              title: "Partner",
            })
          }
          variant={"secondary"}
          size="sm"
        >
          <Trash />
         {t("delete")}
        </Button>
      </div>
    </Card>
  );
}

export default AdminPartnerCard;
