'use client'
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
import { useUIStore } from "@/stores/useUIStore";
import i18n from "@/i18n";
import { useTranslation } from "react-i18next";

function LanguageToggler() {
  const language = useUIStore((state) => state.language);
  const setLanguage = useUIStore((state) => state.setLanguage);
  const {t} = useTranslation('settings')



  return (
    <div className="flex flex-col gap-2">
      <Label className="hidde ">{t('language')}</Label>
      <Select
        value={language}
        onValueChange={(value) => {
          setLanguage(value);
          i18n.changeLanguage(value);
        }}
      >
        <SelectTrigger className="  border-ring/20">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Languages</SelectLabel>
            <SelectItem value="en">English</SelectItem>

            <SelectItem value="fr">Français</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default LanguageToggler;
