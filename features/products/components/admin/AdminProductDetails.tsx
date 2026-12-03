import { Card } from "@/components/ui/card";
import { ProductType } from "../../types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useState } from "react";
import ProductEditForm from "../../forms/ProductEditForm";
import { useTranslation } from "react-i18next";

function AdminProductDetails({ products }: { products: ProductType[] }) {
  const [showForm, setForm] = useState(false);
  const { t } = useTranslation("products");
  const product = products[0];
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  return (
    <div>
      <Card className="p-2 w-[98%] mx-auto max-w-3xl flex flex-col gap-4 lg:flex-row rounded-xl">
        <div className="relative h-82 lg:h-92 w-full lg:w-1/2 rounded-lg overflow-hidden">
          <Image
            src={product.photo}
            fill
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between p-2 ">
          <div>
            <div className="flex mb-4 justify-between gap-2">
              <h2 className="card-title">{product.name}</h2>
              <span className=" text-xs px-2 rounded-full grid place-items-center">
                {new Date(product.updatedAt).toLocaleDateString("en-GB")}
              </span>
            </div>

            <p className="text-primary font-semibold text-lg">
              {product.price.toLocaleString()} FCFA
            </p>
            <div className="flex justify-between gap-2 mt-2 text-muted-foreground">
              <p className="">{product.category}</p>
            </div>
            <div className="flex justify-between gap-2 mt-2 text-muted-foreground">
              <p className={product.inStock ? "success" : "warning"}>
                {product.inStock ? "Disponible" : "Out of stock"}
              </p>
              <p className={product.isActive ? "success" : "warning"}>
                {product.isActive ? "Active" : "Not active"}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              {product.description
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p className="leading-5" key={index}>
                    {paragraph.trim()}
                  </p>
                ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-4">
            <Button
              onClick={() => setForm(true)}
              size={"sm"}
              variant={"outline"}
            >
              <Edit />
              {t("edit")}
            </Button>
            <Button
              onClick={() =>
                openDeleteDialogue({
                  endpoint: `/products/${product.id}`,
                  method: "DELETE",
                  title: "Product",
                })
              }
              size={"sm"}
              variant={"secondary"}
            >
              <Trash />
              {t("delete")}
            </Button>
          </div>
        </div>
      </Card>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20  overflow-y-auto grid place-items-center py-8">
            <ProductEditForm product={product} closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminProductDetails;
