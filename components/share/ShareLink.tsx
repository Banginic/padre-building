"use client";
import { Button } from "../ui/button";
import { Check, Copy, Share } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function ShareLink({ link, title }: { link: string; title: string }) {
  const { t } = useTranslation("components");
  const [isCopied, setCopied] = useState(false);

  function handleCopyLink() {
    navigator.clipboard.writeText(link);
    setCopied(true);
  }

  async function handleShareLink() {
    await navigator.share({
      title: `Check this ${title}`,
      text: "I found this useful",
      url: link,
    });
  }
  return (
    <div className="flex items-center gap-4">
      <Button
        onClick={handleShareLink}
        title="Share link"
        size={"sm"}
        variant={"ghost"}
        className="text-xs"
      >
        <Share />
        <span className="sr-only">{t("share")}</span>
      </Button>
      <Button
        disabled={isCopied}
        onClick={handleCopyLink}
        title="Copy link"
        size={"sm"}
        variant={"ghost"}
        className="text-xs "
      >
        {isCopied ? <Check /> : <Copy />}{" "}
        <span className="sr-only">{isCopied ? t("copied") : t("copy")}</span>
      </Button>
    </div>
  );
}

export default ShareLink;
