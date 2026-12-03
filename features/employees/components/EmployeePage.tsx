"use client";

import { DataRenderer } from "@/components/index";
import { EmployeeType } from "../types";
import EmployeeGrid from "./EmployeeGrid";

function EmployeePage({
  employees,
}: {
  employees: EmployeeType[] | undefined;
}) {
  return (
    <div className="mt-12 max-w-7xl mx-auto lg:px-6">
      <DataRenderer title="employees" isError={!employees} data={employees}>
        {(employees) => <EmployeeGrid employees={employees} />}
      </DataRenderer>
    </div>
  );
}

export default EmployeePage;
