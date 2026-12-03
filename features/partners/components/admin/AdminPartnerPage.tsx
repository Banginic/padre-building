import { DataRenderer, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import AdminPartnerGrid from "./AdminPartnerGrid";
import { getPartners } from "../../actions/getPartners";
import PartnerForm from "../../forms/PartnerForm";
import { useTranslation } from "react-i18next";

function AdminPartnerPage() {
  const [showForm, setForm] = useState(false);
  const {t} = useTranslation('partners')

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Partner"],
    queryFn: getPartners,
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message= {t("partners")} />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
           {t("addPartner")}
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          title="partner"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(partners) => <AdminPartnerGrid partners={partners} />}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <PartnerForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminPartnerPage;
