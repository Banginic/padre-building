"use client";
import { ProductTypes } from "../types";
import { DataRenderer } from "@/components/index";
import ProductDetails from "./ProductDetails";


function ProductDetailsPage({ productsData }: { productsData: ProductTypes }) {
  return (
    <section className="mt-12">
      <DataRenderer
        title="product"
        isError={!productsData || !productsData.data}
        data={productsData?.data}
        renderBack
      >
        {(products) => <ProductDetails products={products} />}
      </DataRenderer>
    </section>
  );
}

export default ProductDetailsPage;
