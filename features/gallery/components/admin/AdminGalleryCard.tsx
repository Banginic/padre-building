import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { GalleryType } from "../../types";
import Image from "next/image";
import { useTranslation } from "react-i18next";

function AdminGalleryCard({ gallery }: { gallery: GalleryType }) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);
const {t}=  useTranslation('gallery')

  return (
    <Card className="w-[98%] rounded-2xl mx-auto max-w-100 p-1.5">
      <div className="w-full h-52 relative rounded-lg overflow-hidden">
        <Image src={gallery.photo} alt={'photo gallery'} fill className="object-cover w-full h-full" />
      </div>
      <div className="mt-6 m-2 flex justify-end items-end">
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/galleries/${gallery.id}`,
              method: "DELETE",
              title: "Photo",
            })
          }
          variant={"secondary"}
          size="sm"
        >
          <Trash />
           {t('delete')}
        </Button>
      </div>
    </Card>
  );
}

export default AdminGalleryCard;
