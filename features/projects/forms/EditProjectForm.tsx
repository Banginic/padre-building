import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction } from "react";
import { LoadingBTN } from "@/components/index";
import { RotateCcw, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ProjectType, ProjectTypes } from "../types";
import { updateProject } from "../actions/updateProject";
import {
  EditProjectSchema,
  EditProjectSchemaType,
} from "../schemas/editProjectSchema";
import { useTranslation } from "react-i18next";

function EditProjectForm({
  closeForm,
  project,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
  project: ProjectType;
}) {
  const {t} = useTranslation('projects')
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<ProjectTypes, EditProjectSchemaType>({
    mutationFn: updateProject,
    queriesToInvalidate: [[project.id]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<EditProjectSchemaType>({
    resolver: zodResolver(EditProjectSchema),
    defaultValues: {
      projectId: project.id,
      projectName: project.projectName,
      description: project.description,
    },
  });

  const onSubmit = async (data: EditProjectSchemaType) => {
    mutate(data);
  };

  return (
    <Card className="p-4 lg:p-6 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>{t('editFormTitle')}</CardTitle>
        <CardDescription className="text-muted-foreground">
         {t('editFormSubtitle')}
        </CardDescription>
      </CardHeader>
      <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
        {/* Photos inputs=========================================================================== */}

        <div className="flex flex-col lg:flex-row mb-5 justify-between  gap-4">
          <Input {...register("projectId", { required: true })} hidden />
          <div className="flex flex-col gap-1.5  w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('projectName')}</Label>
            <Input
              placeholder="Banginic"
              {...register("projectName", { required: true })}
              maxLength={30}
            />
            {errors.projectName && (
              <p className="text-red-500 m-1">{errors.projectName.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between gap-4 mb-5">
          <div className="flex flex-col gap-1.5 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('description')}</Label>
            <Textarea
              {...register("description", { required: true })}
              placeholder={t('descriptionPlaceholder')}
            ></Textarea>
            {errors.description && (
              <p className="text-red-500 m-1">{errors.description.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
          <Button
            size={"sm"}
            onClick={() => reset()}
            type="button"
            title={t('reset')}
            variant="secondary"
          >
            <RotateCcw />
          {t('reset')}
          </Button>
          <Button size={"sm"} disabled={isPending} type="submit">
            {isPending ? (
              <div>
                <LoadingBTN message={t('saving')} />
              </div>
            ) : (
              <>
                <Save />
              {t('update')}
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default EditProjectForm;
