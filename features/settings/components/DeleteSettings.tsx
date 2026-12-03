import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useTranslation } from "react-i18next";


function DeleteSettings({ projectId }: { projectId: string }) {
  const {t} = useTranslation('settings')
  return (
    <section className="border  p-4 rounded-md  w-[95%] max-w-2xl mx-auto">
      <h2 className="card-title font-semibold mb-4">{t('deleteProject')}</h2>
      <div className="text-sm text-foreground/70">
        <p>
          {t('deleteProjectState')}
        </p>
      </div>

      <Button size={"sm"} variant={"danger"} className="mt-8 ">
        <div className="flex gap-2 items-center">
          <Trash size={18} />
          <span>{t('deleteProject')}</span>
        </div>
      </Button>
    </section>
  );
}

export default DeleteSettings;
