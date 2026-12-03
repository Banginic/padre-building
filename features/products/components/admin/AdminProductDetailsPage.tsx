import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import AdminProductDetails from "./AdminProductDetails";
import { getProduct } from "../../actions/getProduct";
import { useTranslation } from "react-i18next";

function AdminProductDetailsPage({ id }: { id: string }) {
  const {t} = useTranslation('products')
  const { isError, isFetching, data } = useQuery({
    queryKey: [id, "Product"],
    queryFn: () => getProduct(id),
  });
  return (
    <div className="w-[98%] max-w-4xl mx-auto py-16">
      <Title message={t('productDetails')} />
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="produit"
          renderBack
        >
          {(products) => <AdminProductDetails products={products} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default AdminProductDetailsPage;
