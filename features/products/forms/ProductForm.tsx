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
import { createProduct } from "../actions/createProduct";
import { ProductTypes } from "../types";
import { ProductSchema, ProductSchemaType } from "../schemas/productSchema";
import CategorySelectState from "../filters/CategorySelectState";
import { useTranslation } from "react-i18next";

function ProductForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  const {t} = useTranslation('products')
  const [category, setCategory] = useState("");
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<ProductTypes, FormData>({
    mutationFn: createProduct,
    queriesToInvalidate: [["Product"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductSchemaType>({
    resolver: zodResolver(ProductSchema),
  });
  const photo = watch("photo");

  const onSubmit = async (data: ProductSchemaType) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("price", data.price.toString());
    formData.append("categoryId", category);
    formData.append("description", data.description);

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
        <CardTitle>{t('addProduct')}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {t('addProductState')}
        </CardDescription>
      </CardHeader>

      <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <div
            title="Ajouter une photo"
            className="my-6 overflow-hidden trans  rounded-sm grid place-items-center mx-auto cursor-pointer"
          >
            <label
              htmlFor="photo"
              className="cursor-pointer h-32 border overflow-hidden"
            >
              <Image
                width={100}
                height={50}
                src={photo ? URL.createObjectURL(photo) : "/placeholder.jpg"}
                alt="Photo du produit"
                className="h-full w-full object-cover"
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
              <p className="text-pink-400">{errors.photo.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 mb-4 w-full">
          <Label className="ml-1.5 text-muted-foreground">{t('productName')}</Label>

          <Input
            placeholder="Lit, Meuble XXL"
            {...register("name", { required: true })}
            maxLength={30}
          />

          {errors.name && (
            <p className="text-red-500 m-1">{errors.name.message}</p>
          )}
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">
              {t('category')}
            </Label>

            <CategorySelectState
              category={category}
              setCategory={setCategory}
            />
          </div>

          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('price')} (FCFA)</Label>

            <Input
              placeholder="2500"
              {...register("price", {
                valueAsNumber: true,
                required: true,
              })}
              maxLength={30}
            />

            {errors.price && (
              <p className="text-red-500 m-1">{errors.price.message}</p>
            )}
          </div>
        </div>

   

        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 w-full">
            <Label className="ml-1.5 text-muted-foreground">{t('description')}</Label>

            <Textarea
              {...register("description", { required: true })}
              placeholder={t('descriptionPlaceholder')}
            />

            {errors.description && (
              <p className="text-red-500 m-1">{errors.description.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
          <Button size={'sm'} 
            onClick={() => reset()}
            type="reset"
            title="Réinitialiser le formulaire"
            variant="secondary"
          >
            <CircleOff />
            {t('clear')}
          </Button>

          <Button size={'sm'} disabled={isPending} type="submit">
            {isPending ? (
              <div>
                <LoadingBTN message="Enregistrement..." />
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

export default ProductForm;
