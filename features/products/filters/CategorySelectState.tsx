"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { LoadingBTN } from "@/components/index";
import { getCategories } from "@/features/categories/actions/getCategories";

function CategorySelectState({
  setCategory,
  category,
}: {
  category: string;
  setCategory: (value: string) => void;
}) {
  const { data, isPending } = useQuery({
    queryKey: ["Category"],
    queryFn: () => getCategories(),
  });

  function handleCategoryChange(value: string) {
    setCategory(value);
  }

  return (
    <div className="flex flex-col gap-0.5 w-full">
      {isPending ? (
        <div>
          <LoadingBTN message="Loading..." />
        </div>
      ) : (
        <Select required value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Categories</SelectLabel>
              {data?.data.map((item) => (
                <SelectItem value={item.id} key={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

export default CategorySelectState;
