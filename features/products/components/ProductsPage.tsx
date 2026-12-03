"use client";
import { ProductTypes } from "../types";
import { AppPagination, DataRenderer } from "@/components/index";
import ProductGrid from "./ProductGrid";
import CategoryFilter from "../filters/CategoryFilter";
import SearchFilter from "../filters/SearchFilter";

function ProductsPage({ productsData }: { productsData: ProductTypes }) {
  return (
    <div>
        <section className="mt-8 max-w-3xl mx-auto">
            <CategoryFilter />
            <SearchFilter />
        </section>
      <section className="mt-12">
        <DataRenderer
          title="product"
          isError={!productsData || !productsData.data}
          data={productsData?.data}
        >
          {(products) => <ProductGrid products={products} />}
        </DataRenderer>
        {productsData?.pagination && (
          <AppPagination
            page={productsData.pagination.page}
            totalPages={productsData.pagination.totalPages}
          />
        )}
      </section>
    </div>
  );
}

export default ProductsPage;
