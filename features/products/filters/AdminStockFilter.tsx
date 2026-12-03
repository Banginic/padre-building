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

function AdminStockFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentState = searchParams.get("inStock") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("inStock");
      router.push(`${pathname}`);
      return;
    }

    params.set("inStock", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-0.5 w-40">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Stocks</Label>
      </div>

      <>
        <Select value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full max-w-48 border-ring/20">
            <SelectValue placeholder="Select stock" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Stocks</SelectLabel>
              <SelectItem value="all">All</SelectItem>

              <SelectItem value={"true"}>In stock</SelectItem>
              <SelectItem value={"false"}>Out of stock</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </>
    </div>
  );
}

export default AdminStockFilter;
