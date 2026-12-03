"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/features/categories/actions/getCategories";
import { Button } from "@/components/ui/button";

function CategoryFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { data, isFetching, isError } = useQuery({
    queryKey: ["Category"],
    queryFn: getCategories,
  });

  const currentState = searchParams.get("category") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("category");
      router.push(`${pathname}`);
      return;
    }

    params.set("category", value);

    router.replace(`${pathname}?${params.toString()}`);
  }
  if (isFetching) {
    return (
      <ul className="flex justify-center gap-2 animate-pulse">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <li key={item} className="h-8 w-28 rounded-md bg-muted"></li>
        ))}
      </ul>
    );
  }
  if (isError) {
    return <p className="danger p-1">Error</p>;
  }

  return (
    <ul className="flex items-center  p-2 rounded-lg bg-muted px-2 mx-auto gap-2 flex-nowrap overflow-x-auto scrollbar-hide py-2">
      <li className="shrink-0">
        <Button
          size={"sm"}
          variant={currentState === "" ? "default" : "secondary"}
          onClick={() => handleValueChange("all")}
        >
          {"All"}
        </Button>
      </li>

      {data?.data.map((item) => (
        <li key={item.id} className="shrink-0">
          <Button
            variant={currentState === item.id ? "default" : "secondary"}
            size={"sm"}
            onClick={() => handleValueChange(item.id)}
          >
            {item.name}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default CategoryFilter;
