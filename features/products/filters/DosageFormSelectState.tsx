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
import { DOSAGE_FORMS } from "../constants";

function DosageFormSelectState({
  setState,
  state,
}: {
  state: string;
  setState: (value: string) => void;
}) {
  function handleStateChange(value: string) {
    setState(value);
  }

  return (
    <div className="flex flex-col gap-0.5 w-full">
      <Select required value={state} onValueChange={handleStateChange}>
        <SelectTrigger className="w-full ">
          <SelectValue placeholder="Select dosage form" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Dosages</SelectLabel>
            {DOSAGE_FORMS.map((item) => (
              <SelectItem value={item} key={item}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default DosageFormSelectState;
