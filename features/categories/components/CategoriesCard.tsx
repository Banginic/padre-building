import { CategoryType } from "../types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useTranslation } from "react-i18next";

function CategoriesCard({ category }: { category: CategoryType }) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);
  const {t} = useTranslation('category')

  return (
    <Card className="w-[98%] mx-auto max-w-100 p-4 lg:p-6">
      <h2 className="text-lg">{category.name}</h2>
      <div className="mt-4 flex justify-end items-end">
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/categories/${category.id}`,
              method: "DELETE",
              title: "Category",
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

export default CategoriesCard;
