import { Card } from "@/components/ui/card";
import { NewsType } from "../../types";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useTranslation } from "react-i18next";

function AdminNewsDetails({ news }: { news: NewsType[] }) {
  const { t } = useTranslation("news");
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  const singleNews = news[0];
  return (
    <Card className="p-4 lg:p-6 space-y-4 w-[98%] max-w-2xl mx-auto">
      <div>
        <span className="text-muted-foreground">{t("title")}</span>
        <p>{singleNews.subject}</p>
      </div>
      <div>
        <span className="text-muted-foreground">{t("newsBody")}</span>
        <div className="space-y-2">
          {singleNews.body
            .split(/\n\s*\n/)
            .filter(Boolean)
            .map((paragraph, index) => (
              <p className="leading-5" key={index}>
                {paragraph.trim()}
              </p>
            ))}
        </div>
      </div>
      <div className="flex items-end justify-end gap-4 mt-12">
        <Button variant={"secondary"} className="">
          <Edit />
          {t("edit")}
        </Button>
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/news/${singleNews.id}`,
              title: "News",
              method: "DELETE",
            })
          }
          variant={"destructive"}
          className=""
        >
          <Trash />
          {t("delete")}
        </Button>
      </div>
    </Card>
  );
}

export default AdminNewsDetails;
