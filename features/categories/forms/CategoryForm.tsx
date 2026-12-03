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
import { CategoryTypes } from "../types";
import { CategorySchema, CategorySchemaType } from "../schemas/categorySchema";
import { createCategory } from "../actions/createCategory";
import { useTranslation } from "react-i18next";

function CategoryForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  const {t} = useTranslation('category')
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<CategoryTypes, CategorySchemaType>({
    mutationFn: createCategory,
    queriesToInvalidate: [["Category"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<CategorySchemaType>({
    resolver: zodResolver(CategorySchema),
  });

  const onSubmit = async (data: CategorySchemaType) => {
    mutate(data);
  };
  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>{t('addCategory')}</CardTitle>
        <CardDescription className="text-muted-foreground">
         {t('addCategoryState')}
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-between gap-4 mb-4">
            <div className="flex flex-col gap-1.5 w-full">
              <Label className="ml-1.5 text-muted-foreground">{t('name')}</Label>
              <Input
                {...register("name", { required: true })}
                placeholder={t('namePlaceholder')}
              />
              {errors.name && (
                <p className="text-red-500 m-1">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
            <Button
              onClick={() => reset()}
              type="reset"
              title="Clear form"
              variant="secondary"
            >
              <CircleOff />
              {t('clear')}
            </Button>
            <Button disabled={isPending} type="submit">
              {isPending ? (
                <div>
                  <LoadingBTN message="Saving..." />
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
      </>
    </Card>
  );
}

export default CategoryForm;
