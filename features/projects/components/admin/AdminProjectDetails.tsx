import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ProjectType } from "../../types";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useState } from "react";
import EditProjectForm from "../../forms/EditProjectForm";
import { useTranslation } from "react-i18next";

function AdminProjectDetails({ projects }: { projects: ProjectType[] }) {
  const {t} = useTranslation('projects')
  const [showForm, setForm] = useState(false);
  const project = projects[0];
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  return (
    <Card className="p-2 lg:p-6 space-y-4">
      <div className="w-full rounded-md overflow-hidden h-52 lg:h-72 relative">
        <Image
          src={project.photos[0].photo}
          alt={project.projectName}
          fill
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center justify-between gap-2 ">
       
          <h1 className="card-title">{project.projectName}</h1>
    

       
          <p>{new Date(project.createdAt).toLocaleDateString("en-GB")}</p>
       
      </div>

     
        <p className="text-muted-foreground">{project.description}</p>
    
      <div className="mt-12 flex justify-end gap-4 items-end">
        <Button onClick={() => setForm(true)} size={"sm"} variant={"outline"}>
          <Edit />
          {t('edit')}
        </Button>
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/projects/${project.id}`,
              method: "GET",
              title: "Project",
            })
          }
          size={"sm"}
          variant={"secondary"}
        >
          <Trash />
          {t('delete')}
        </Button>
      </div>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl overflow-y-auto bg-background/20 grid place-items-center py-8">
            <EditProjectForm project={project} closeForm={setForm} />
          </div>
        )}
      </>
    </Card>
  );
}

export default AdminProjectDetails;
