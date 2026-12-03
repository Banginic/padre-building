"use client";

import { useTranslation } from "react-i18next";

function ErrorFetching({
  retry,
  message,
}: {
  message: string;
  retry?: () => void;
}) {
  const { t } = useTranslation("components");
  return (
    <div className="h-full w-full grid place-items-center text-center mt-8">
      <div>
        <h2 className="card-title font-semibold ">{message}</h2>
        <p className="card-description mt-1">{t("errorPrompt")}</p>
        <button
          // onClick={retry}
          className="text-sm border  hover:border-accent bg-secondary-foreground text-secondary py-2 px-4 cursor-pointer rounded mt-4"
        >
          {t("retry")}
        </button>
      </div>
    </div>
  );
}

export default ErrorFetching;
