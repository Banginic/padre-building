"use client";
import { Button } from "../ui/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function CopyItem({ link }: { link: string }) {
  const [isCopied, setCopied] = useState(false);
  const {t} = useTranslation('components')

  function handleCopyLink() {
    navigator.clipboard.writeText(link);
    setCopied(true);
  }

  return (
    <Button
      disabled={isCopied}
      onClick={handleCopyLink}
      title="Copy "
      size={"sm"}
      variant={"ghost"}
      className="text-xs w-22"
    >
      {isCopied ? <Check /> : <Copy />}{" "}
      <span>{isCopied ? t('copied') : t('copy')}</span>
    </Button>
  );
}

export default CopyItem;
