"use client";
import { useQuery } from "@tanstack/react-query";
import { getGalleries } from "../actions/getGalleries";
import { DataRenderer } from "@/components/index";
import GallerySectionGrid from "./GallerySectionGrid";
import { GallerySkeleton } from "./GallerySkeleton";

export default function GallerySection() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Photo"],
    queryFn: getGalleries,
  });

  return (
    <section className=" py-24 md:py-32">
      
      <div className="mt-12">
        <DataRenderer
          title="photo"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          loader={<GallerySkeleton />}
        >
          {(galleries) => <GallerySectionGrid gallery={galleries} />}
        </DataRenderer>
      </div>
    </section>
  );
}
