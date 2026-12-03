'use client'
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

function TransferSettings({ projectId }: { projectId: string }) {
  const {t} = useTranslation('settings')
  return (
    <section className="border p-4 rounded-md  w-[95%] max-w-2xl mx-auto">
      <h2 className="card-title font-semibold mb-4">{t('transferProject')}</h2>
      <div className="text-sm text-muted-foreground">
        <p>
         {t('transferState')}
        </p>
      </div>

      <Button
        size={"sm"}
        variant={"secondary"}
        className="mt-8  cursor-not-allowed"
      >
        {t('transferProject')}
      </Button>
    </section>
  );
}

export default TransferSettings;
