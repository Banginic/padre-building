import { useQuery } from "@tanstack/react-query";
import { ProductSearchParamsType } from "../../types";
import { AppPagination, DataRenderer, TableSkeleton, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { getProducts } from "../../actions/getProducts";
import ProductForm from "../../forms/ProductForm";
import AdminProductFilter from "../../filters/AdminProductFilter";
import { useTranslation } from "react-i18next";
import { ul } from "framer-motion/client";
import AdminProductCard from "./AdminProductCard";

function AdminProductPage({ params }: { params: ProductSearchParamsType }) {
  const { t } = useTranslation("products");
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Product", params],
    queryFn: () => getProducts(params),
  });
  return (
    <div className="w-[98%] max-w-2xl mx-auto py-16">
      <Title message={t("products")} />
    
        <section className="flex mt-8  gap-4 items-end flex-wrap justify-end">
          <AdminProductFilter />
          <Button size={"sm"} onClick={() => setForm(true)}>
            <PlusCircle />
            {t("addProduct")}
          </Button>
        </section>

      <section className="mt-12  max-w-2xl mx-auto">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="produit"
          loader={<TableSkeleton />}
        >
          {(products) => (
            <ul className="grid gap-2 ">
              {products.map((product, index) => (
                <li key={index}>
                  <AdminProductCard product={product} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
        <>
          {data?.pagination && (
            <AppPagination
              page={data?.pagination.page}
              totalPages={data?.pagination.totalPages}
            />
          )}
        </>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20  overflow-y-auto grid place-items-center py-8">
            <ProductForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminProductPage;
