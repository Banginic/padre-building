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
import Image from "next/image";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmployeeTypes } from "../types";
import { EmployeeSchema, EmployeeSchemaType } from "../schemas/EmployeeSchema";
import { createEmployee } from "../actions/createEmployee";
import { useTranslation } from "react-i18next";

function EmployeeForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
 const {t} = useTranslation('employees');
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<EmployeeTypes, FormData>({
    mutationFn: createEmployee,
    queriesToInvalidate: [["Employee"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EmployeeSchemaType>({
    resolver: zodResolver(EmployeeSchema),
  });
  const photo = watch("photo");

  const onSubmit = async (data: EmployeeSchemaType) => {
      const formData = new FormData();

  formData.append("name", data.name);
  formData.append("position", data.position);
  formData.append("qualification", data.qualification);
  formData.append("phone", data.phone) ;
  formData.append("email", data.email);
  formData.append("bio", data.bio);

  if (data.photo) {
    formData.append("photo", data.photo);
  }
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
        <CardTitle>{t('addEmployee')}</CardTitle>
        <CardDescription className="text-muted-foreground">
     {t('addState')}
        </CardDescription>
      </CardHeader>

      <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
        <div>
          <div
            title="Add Photo"
            className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer "
          >
            <label
              htmlFor="photo"
              className="cursor-pointer border border-ring/20 size-32 lg:size-42 rounded-full  overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo ? URL.createObjectURL(photo) : "/placeholder.jpg"}
                alt="Program photos"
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
        </div>
        <div className="flex flex-col lg:flex-row mb-4 justify-between gap-4">
          <div className="flex flex-col gap-1.5  w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('fullName')}</Label>
            <Input
              placeholder="Mary Jones"
              {...register("name", { required: true })}
              maxLength={30}
            />
            {errors.name && (
              <p className="text-red-500 m-1">{errors.name.message}</p>
            )}
          </div>
        </div>
        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('phone')}</Label>
            <Input
              placeholder="672640914"
              {...register("phone", {
                required: true,
              })}
              maxLength={30}
            />
            {errors.phone && (
              <p className="text-red-500 m-1">{errors.phone.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('email')}</Label>
            <Input
              placeholder="example@email.com"
              type="email"
              {...register("email", {
                required: true,
              })}
              maxLength={30}
            />
            {errors.email && (
              <p className="text-red-500 m-1">{errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('role')}</Label>
            <Input
              placeholder="Manager"
              {...register("position", {
                required: true,
              })}
              maxLength={30}
            />
            {errors.position && (
              <p className="text-red-500 m-1">{errors.position.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">
              {t('qualification')}
            </Label>
            <Input
              placeholder="Bsc. Computer Sc."
              {...register("qualification", {
                required: true,
              })}
              maxLength={50}
            />
            {errors.qualification && (
              <p className="text-red-500 m-1">{errors.qualification.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between gap-4 ">
          <div className="flex flex-col gap-1.5 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('bio')}</Label>
            <Textarea
              {...register("bio", { required: true })}
              placeholder="Enter a brief bio"
            ></Textarea>
            {errors.bio && (
              <p className="text-red-500 m-1">{errors.bio.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
          <Button
           size={'sm'}
            onClick={() => reset()}
            type="reset"
            title="Clear form"
            variant="secondary"
          >
            <CircleOff />
            {t('clear')}
          </Button>
          <Button
          size={'sm'}
          disabled={isPending} type="submit">
            {isPending ? (
              <div>
                <LoadingBTN message="Saving..." />
              </div>
            ) : (
              <>
                <Save />
              {  t('save')}
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default EmployeeForm;
