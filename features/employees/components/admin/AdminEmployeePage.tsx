import { useQuery } from "@tanstack/react-query";
import { EmployeeSearchParamsType } from "../../types";
import { getEmployees } from "../../actions/getEmployees";
import { DataRenderer, TableSkeleton, Title } from "@/components/index";
import AdminEmployeeCard from "./AdminEmployeeCard";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import EmployeeForm from "../../forms/EmployeeForm";
import { useTranslation } from "react-i18next";
import { ul } from "framer-motion/client";

function AdminEmployeePage({ params }: { params: EmployeeSearchParamsType }) {
  const { t } = useTranslation("employees");
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Employee", params],
    queryFn: () => getEmployees(params),
  });
  return (
    <div className="w-[98%] max-w-4xl mx-auto py-16">
      <Title message={t("employees")} />
      <section className="mt-8 flex justify-end items-end gap-4 lg:gap-8">
        <Button size={'sm'} onClick={() => setForm(true)}>
          <PlusCircle />
          {t("addEmployee")}
        </Button>
      </section>
      <section className="mt-12 max-w-2xl mx-auto">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="employee"
          loader={<TableSkeleton />}
        >
          {(employees) => (
            <ul className="flex flex-col gap-2">
              {employees.map((employee, index) => (
                <li key={employee.id}>
                  <AdminEmployeeCard
                    key={employee.id}
                    index={index}
                    employee={employee}
                  />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20  overflow-y-auto grid place-items-center py-8">
            <EmployeeForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminEmployeePage;
