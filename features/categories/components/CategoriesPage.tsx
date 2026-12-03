import { DataRenderer, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import CategoryGrid from "./CategoryGrid";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../actions/getCategories";
import { useState } from "react";
import CategoryForm from "../forms/CategoryForm";
import { useTranslation } from "react-i18next";

function CategoriesPage() {
  const [showForm, setForm] = useState(false);
  const { t } = useTranslation("category");

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Category"],
    queryFn: getCategories,
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message={t("categories")} />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          {t("addCategory")}
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          title="Categories"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(categories) => <CategoryGrid categories={categories} />}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <CategoryForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default CategoriesPage;
