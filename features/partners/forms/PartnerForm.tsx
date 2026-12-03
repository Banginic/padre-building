import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction } from "react";
import { LoadingBTN } from "@/components/index";
import { CircleOff, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PartnerTypes } from "../types";
import Image from "next/image";
import { createPartner } from "../actions/createPartner";
import { PartnerSchema, PartnerSchemaType } from "../schemas/partnerSchema";
import { useTranslation } from "react-i18next";

function PartnerForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  const  {t} = useTranslation('partners')
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<PartnerTypes, FormData>({
    mutationFn: createPartner,
    queriesToInvalidate: [["Partner"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm<PartnerSchemaType>({
    resolver: zodResolver(PartnerSchema),
  });

  const photo = watch("photo");

  const onSubmit = async (data: PartnerSchemaType) => {
    const formData = new FormData();

    formData.append("name", data.name);

    if (data.photo) {
      formData.append("photo", data.photo);
    }
    mutate(formData);
  };
  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-lg mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle> {t("formTitle")}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {t("formSubtitle")}
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer "
          >
            <label
              htmlFor="photo"
              className="cursor-pointer size-42  mx-auto border border-ring/20 rounded-lg  overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo ? URL.createObjectURL(photo) : "/placeholder.jpg"}
                alt="gallery photos"
                className="h-full w-full object-cover  "
              />
              <input
                type="file"
                hidden
                id="photo"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setValue("photo", file, {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {errors.photo && (
              <p className="text-pink-400 ">{errors.photo.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5  w-full">
            <Label className="ml-1.5 text-muted-foreground"> {t("name")}</Label>
            <Input
              placeholder= {t("name")}
              {...register("name", { required: true })}
              maxLength={30}
            />
            {errors.name && (
              <p className="text-red-500 m-1">{errors.name.message}</p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
            <Button
              size={"sm"}
              onClick={() => reset()}
              type="reset"
              title="Clear form"
              variant="secondary"
            >
              <CircleOff />
              {t("clear")}
            </Button>
            <Button size={"sm"} disabled={isPending} type="submit">
              {isPending ? (
                <div>
                  <LoadingBTN message= {t("saving")} />
                </div>
              ) : (
                <>
                  <Save />
                   {t("save")}
                </>
              )}
            </Button>
          </div>
        </form>
      </>
    </Card>
  );
}

export default PartnerForm;
