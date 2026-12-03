import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction, useState } from "react";
import { LoadingBTN } from "@/components/index";
import { CircleOff, Save, X } from "lucide-react";
import Image from "next/image";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ProjectTypes } from "../types";
import { createProject } from "../actions/createProject";
import { ProjectSchema, ProjectSchemaType } from "../schemas/projectSchema";
import { useTranslation } from "react-i18next";

function ProjectForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
const {t} = useTranslation('projects')

  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<ProjectTypes, FormData>({
    mutationFn: createProject,
    queriesToInvalidate: [["Project"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProjectSchemaType>({
    resolver: zodResolver(ProjectSchema),
  });
  const photo1 = watch("photo1");
  const photo2 = watch("photo2");
  const photo3 = watch("photo3");
  const photo4 = watch("photo4");


  const onSubmit = async (data: ProjectSchemaType) => {
    const formData = new FormData();

    formData.append("projectName", data.projectName);
    formData.append("description", data.description);

    const photos = [
      data.photo1,
      data.photo2,
      data.photo3,
      data.photo4,
    ].filter((photo): photo is File => Boolean(photo));

    photos.forEach((photo) => {
      formData.append("photos", photo);
    });
    mutate(formData);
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
        <CardTitle>{t('projectFormTitle')}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {t('projectFormSubtitle')}
        </CardDescription>
      </CardHeader>
      <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
        {/* Photos inputs=========================================================================== */}
        <div className="flex justify-between gap-2">
          {/* PHOTO 1=============================== */}
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer border- border-dashed"
          >
            <label
              htmlFor="photo1"
              className="cursor-pointer h-18 rounded border-2 border-dashed overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo1 ? URL.createObjectURL(photo1) : "/placeholder.jpg"}
                alt="Program photos"
                className="h-full w-full object-cover  "
              />
              <input
                type="file"
                hidden
                id="photo1"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setValue("photo1", file, {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {errors.photo1 && (
              <p className="text-pink-400 ">{errors.photo1.message}</p>
            )}
          </div>
           {/* PHOTO 2=============================== */}
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer border-2 border-dashed"
          >
            <label
              htmlFor="photo2"
              className="cursor-pointer h-18 rounded  overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo2 ? URL.createObjectURL(photo2) : "/placeholder.jpg"}
                alt="Program photos"
                className="h-full w-full object-cover  "
              />
              <input
                type="file"
                hidden
                id="photo2"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setValue("photo2", file, {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {errors.photo2 && (
              <p className="text-pink-400 ">{errors.photo2.message}</p>
            )}
          </div>
           {/* PHOTO 3=============================== */}
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer border-2 border-dashed"
          >
            <label
              htmlFor="photo3"
              className="cursor-pointer h-18 rounded  overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo3 ? URL.createObjectURL(photo3) : "/placeholder.jpg"}
                alt="Program photos"
                className="h-full w-full object-cover  "
              />
              <input
                type="file"
                hidden
                id="photo3"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setValue("photo3", file, {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {errors.photo3 && (
              <p className="text-pink-400 ">{errors.photo3.message}</p>
            )}
          </div>
           {/* PHOTO 4=============================== */}
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer border-2 border-dashed"
          >
            <label
              htmlFor="photo4"
              className="cursor-pointer h-18 rounded  overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo4 ? URL.createObjectURL(photo4) : "/placeholder.jpg"}
                alt="Program photos"
                className="h-full w-full object-cover  "
              />
              <input
                type="file"
                hidden
                id="photo4"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setValue("photo4", file, {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {errors.photo4 && (
              <p className="text-pink-400 ">{errors.photo4.message}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col lg:flex-row mb-5 justify-between  gap-4">
          <div className="flex flex-col gap-1.5  w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('projectName')}</Label>
            <Input
              placeholder={t('projectName')}
              {...register("projectName", { required: true })}
              maxLength={50}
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
            type="reset"
            title={t('clear')}
            variant="secondary"
          >
            <CircleOff />
           {t('clear')}
          </Button>
          <Button size={"sm"} disabled={isPending} type="submit">
            {isPending ? (
              <div>
                <LoadingBTN message={t('saving')}/>
              </div>
            ) : (
              <>
                <Save />
                {t('save')}
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default ProjectForm;
