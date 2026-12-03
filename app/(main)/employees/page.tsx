export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import { getServerEmployees } from "@/features/employees/actions/getServerEmployees";
import EmployeePage from "@/features/employees/components/EmployeePage";
import { EmployeeMetadata, } from "@/features/employees/metadata/employeeMetadata";

export const metadata = EmployeeMetadata

async function page() {
  const data = await getServerEmployees({});
  const employees = data?.data;

  return (
    <div className="p-2 py-16 2xl:py-32">
      <PageHeading
        title="Meet Our Pharmacy Team"
        subtitle="Dedicated professionals committed to providing trusted pharmaceutical care and helping you make informed decisions about your health."
      />
      {/* <EmployeePage employees={employees} /> */}
    </div>
  );
}

export default page;
