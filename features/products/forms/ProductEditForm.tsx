import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction, useState } from "react";
import { LoadingBTN } from "@/components/index";
import { RotateCcw, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ProductType, ProductTypes } from "../types";
import AdminStatusUpdateFilter from "../filters/AdminStatusUpdateFilter";
import AdminStockUpdateFilter from "../filters/AdminStockUpdateFilter";
import { updateProduct } from "../actions/updateProduct";
import {
  ProductEditSchema,
  ProductEditSchemaType,
} from "../schemas/productEditSchema";
import { useTranslation } from "react-i18next";

function ProductEditForm({
  closeForm,
  product,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
  product: ProductType;
}) {
  const { t } = useTranslation("products");
  const [stock, setStock] = useState(product.isActive ? "true" : "false");
  const [status, setStatus] = useState(product.inStock ? "true" : "false");
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<ProductTypes, ProductEditSchemaType>({
    mutationFn: (body) =>
      updateProduct({ ...body, inStock: stock, isActive: status }),
    queriesToInvalidate: [[product.id], ["Product"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<ProductEditSchemaType>({
    resolver: zodResolver(ProductEditSchema),
    defaultValues: {
      name: product.name,
      productId: product.id,
      price: product.price,
      description: product.description,
    },
  });

  const onSubmit = async (data: ProductEditSchemaType) => {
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
        <CardTitle>{t("updateProductTitle")}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {t("updateProductState")}
        </CardDescription>
      </CardHeader>

      <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          placeholder="Paracétamol 500 mg"
          {...register("productId", { required: true })}
          hidden
        />

        <div className="flex flex-col gap-1.5 mb-4 w-full">
          <Label className="ml-1.5 text-muted-foreground">
            {t("productName")}
          </Label>
          <Input
            placeholder="Piano"
            {...register("name", { required: true })}
            maxLength={30}
          />
          {errors.name && (
            <p className="text-red-500 m-1">{errors.name.message}</p>
          )}
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <AdminStatusUpdateFilter
              currentState={status}
              setState={setStatus}
            />
          </div>

          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">
              {t("price")} (FCFA)
            </Label>
            <Input
              type="number"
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

        <div className="flex flex-col gap-1.5 mb-4 w-full">
          <AdminStockUpdateFilter currentState={stock} setState={setStock} />
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-1.5 w-full">
            <Label className="ml-1.5 text-muted-foreground">
              {t("description")}
            </Label>
            <Textarea
              {...register("description", { required: true })}
              placeholder={t("descriptionPlaceholder")}
            />
            {errors.description && (
              <p className="text-red-500 m-1">{errors.description.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
          <Button
            onClick={() => reset()}
            type="button"
            title="Réinitialiser le formulaire"
            variant="secondary"
          >
            <RotateCcw />
            {t("reset")}
          </Button>

          <Button disabled={isPending} type="submit">
            {isPending ? (
              <div>
                <LoadingBTN message="Enregistrement..." />
              </div>
            ) : (
              <>
                <Save />
                {t("update")}
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default ProductEditForm;
