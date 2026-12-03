import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { getEmployee } from "../../actions/getEmployee";
import AdminEmployeeDetails from "./AdminEmployeeDetails";
import { useTranslation } from "react-i18next";

function AdminEmployeeDetailsPage({ id }: { id: string }) {
  const {t} = useTranslation('employees')
  const { isError, isFetching, data } = useQuery({
    queryKey: ["Employee", id, "Admin"],
    queryFn: () => getEmployee(id),
  });
  return (
    <div className="w-[98%] max-w-4xl mx-auto py-16">
      <Title message={t('employeeDetails')} />
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="Employee"
          renderBack
        >
          {(employees) => <AdminEmployeeDetails employees={employees} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default AdminEmployeeDetailsPage;
