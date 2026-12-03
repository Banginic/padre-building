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

function AdminStockUpdateFilter({
  currentState,
  setState,
}: {
  currentState: string;
  setState: (value: string) => void;
}) {
  function handleValueChange(value: string) {
    setState(value);
  }

  return (
    <div className="flex flex-col gap-0.5 w-full">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Stock</Label>
      </div>

      <>
        <Select value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select stock" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Stock</SelectLabel>

              <SelectItem disabled={currentState === "true"} value={"true"}>
                In stock
              </SelectItem>
              <SelectItem disabled={currentState === "false"} value={"false"}>
                Out of stock
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </>
    </div>
  );
}

export default AdminStockUpdateFilter;
