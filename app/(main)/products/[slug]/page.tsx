import PageHeading from "@/components/share/PageHeading";
import { getServerFetchProduct } from "@/features/products/actions/getServerProduct";
import ProductDetailsPage from "@/features/products/components/ProductDetailsPage";
import { productGeneratedMetadata } from "@/features/products/metadata/productGeneratedMetdata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const paramsId = await params;
  const data = await getServerFetchProduct(paramsId.slug);

  if (!data || !data.data) {
    return {
      title: "Product Not Found - Geena Pharmacy LTD",
      description: "This product data could not be found.",
    };
  }

  return productGeneratedMetadata(data?.data[0]);
}

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const paramsId = await params;
  const data = await getServerFetchProduct(paramsId.slug);

  if (!data || !data.data || data.data.length === 0) {
    notFound();
  }
  return (
    <div className="py-16 mx-auto max-w-7xl px-2 lg:px-6">
      <section className="sr-only">
        <PageHeading title={data?.data[0].name} />
      </section>
      <ProductDetailsPage productsData={data} />
    </div>
  );
}

export default page;
