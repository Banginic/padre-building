"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getActiveProducts } from "../actions/getActiveProducts";
import SectionHeading from "@/components/share/SectionHeading";
import { DataRenderer } from "@/components/index";
import ProductGrid from "./ProductGrid";
import SearchFilterState from "../filters/SearchStateFilter";
import { getProducts } from "../actions/getProducts";
import { useDebounce } from "@/hooks/useDebounce";
import ProductSkeleton from "./ProductSkeleton";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function ProductSection() {
  const [search, setSearch] = useState("");
  const debounceSearch = useDebounce(search);

  const params = {
    page: 1,
    limit: 10,
    search: debounceSearch,
    inStock: "",
    isActive: "true",
    category: "",
  };

  const { data, isFetching, isError } = useQuery({
    queryKey: [params],
    queryFn: () => getProducts(params),
  });
  return (
    <section className="py-24 md:py-32 mx-auto max-w-7xl px-2 lg:px-6">
      <div className="space-y-8">
        <SectionHeading
          center
          eyebrow=""
          title="Nos Produits & Équipements"
          subtitle="Découvrez notre gamme d’équipements et de matériels professionnels sélectionnés pour répondre aux exigences de vos projets en topographie, ingénierie et construction."
        />
        <SearchFilterState searchState={search} setSearchState={setSearch} />
      </div>
      <div className="mt-12">
        <DataRenderer
          title="product"
          data={data?.data}
          isError={isError}
          isLoading={isFetching}
          loader={<ProductSkeleton />}
        >
          {(products) => <ProductGrid products={products} />}
        </DataRenderer>
      </div>

      <div className="flex items-center justify-center text-center mt-12">
        <Button asChild variant={"outline"}>
          <Link href={"/products"}>
            Voir plus
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export default ProductSection;
