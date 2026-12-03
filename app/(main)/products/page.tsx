export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import { getServerProducts } from "@/features/products/actions/getServerProducts";
import ProductsPage from "@/features/products/components/ProductsPage";
import { ProductMetadata } from "@/features/products/metadata/productPageMetadata";
import { ProductSearchParamsType } from "@/features/products/types";

export const metadata = ProductMetadata;
async function page({
  searchParams,
}: {
  searchParams: Promise<ProductSearchParamsType>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page || 1,
    limit: queries.limit || 15,
    category: queries.category || "",
    search: queries.search || "",
    isActive: queries.isActive || "true",
    inStock: queries.inStock || "",
  };

  const data = await getServerProducts(params);

  return (
    <div className="py-16 2xl:py-24 mx-auto max-w-7xl px-2 lg:px-6">
      <PageHeading
        title="Nos Équipements"
        subtitle="Explorez notre catalogue d’équipements et de matériels professionnels pour la topographie, l’ingénierie et la construction. Trouvez les solutions adaptées à vos besoins."
      />
      {/* <ProductsPage productsData={data} /> */}
    </div>
  );
}

export default page;
