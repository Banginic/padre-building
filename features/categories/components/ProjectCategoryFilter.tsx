"use client";

import { useQuery } from "@tanstack/react-query";
import { LoadingBTN } from "@/components/index";
import { getCategories } from "@/features/categories/actions/getCategories";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProjectCategorySkeleton from "./ProjectCategorySkeleton";

function CategoryFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setCategory] = useState("all");
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Category"],
    queryFn: () => getCategories(),
  });

  function handleSelection(value: string) {
    setCategory(value);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");

    if (value === "all") {
      params.delete("category");
      router.replace(`${pathname}?${params.toString()}`);
      return;
    }

    params.set("category", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  if (isError) {
    return <p className="danger p-1">Error</p>;
  }

  return (
    <div className=" w-[98%] max-w-2xl mx-auto mt-8">
      {isFetching ? (
        <ProjectCategorySkeleton/>
      ) : (
        <div className="flex items-center justify-center flex-wrap gap-2">
          <Button
            onClick={() => handleSelection("all")}
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
          >
            All
          </Button>
          <>
            {data?.data.map((item) => (
              <Button
                key={item.id}
                variant={selectedCategory === item.id ? "default" : "ghost"}
                onClick={() => handleSelection(item.id)}
                size="sm"
              >
                {item.name}
              </Button>
            ))}
          </>
        </div>
      )}
    </div>
  );
}

export default CategoryFilter;
