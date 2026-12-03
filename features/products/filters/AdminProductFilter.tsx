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
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { LoadingBTN } from "@/components/index";
import { getCategories } from "@/features/categories/actions/getCategories";
import { useTranslation } from "react-i18next";

function AdminProductFilter() {
  const {t} = useTranslation('products')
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
  if (isError) {
    return <p className="danger p-1">Error</p>;
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">{t('categories')}</Label>
      </div>

      {isFetching ? (
        <LoadingBTN message="Loading..." />
      ) : (
        <>
          <Select value={currentState} onValueChange={handleValueChange}>
            <SelectTrigger className="w-full max-w-78 border-ring/20">
              <SelectValue placeholder={t('selectCategory')} />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>{t('categories')}</SelectLabel>
                <SelectItem value="all">{t('all')}</SelectItem>
                {data?.data.map((category) => (
                  <SelectItem value={category.id} key={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </>
      )}
    </div>
  );
}

export default AdminProductFilter;
