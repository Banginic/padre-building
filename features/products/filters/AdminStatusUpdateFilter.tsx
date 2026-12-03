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

function AdminStatusUpdateFilter({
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
        <Label className="text-sm text-muted-foreground ml-1">Status</Label>
      </div>

      <>
        <Select value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Status</SelectLabel>

              <SelectItem disabled={currentState === "true"} value={"true"}>
                Active
              </SelectItem>
              <SelectItem disabled={currentState === "false"} value={"false"}>
                Inactive
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </>
    </div>
  );
}

export default AdminStatusUpdateFilter;
