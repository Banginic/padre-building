"use client";
import { useTranslation } from "react-i18next";
import Spiner from "./Spiner";

function Loading() {
  const { t } = useTranslation("components");
  return (
    <div className="mt-32 w-full">
      <div className="heading3  text-center flex justify-center gap-6 flex-col items-center">
        <div>
          <Spiner />
          <h2 className="animate-pulse text-blue-400 text:lg xl:text-2xl">
            {t("loading")}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Loading;
