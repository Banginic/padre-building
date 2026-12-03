"use client";

import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../actions/getEmployees";
import { DataRenderer } from "@/components/index";
import EmployeeGrid from "./EmployeeGrid";
import SectionHeading from "@/components/share/SectionHeading";
import ProductSkeleton from "@/components/share/ProductSkeleton";

function EmployeeSection() {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Employee"],
    queryFn: () => getEmployees({ limit: 3 }),
  });
  return (
    <section className="py-24 md:py-32 mx-auto max-w-7xl px-2 lg:px-6">
      <SectionHeading
        center
        eyebrow=""
        title="Notre Équipe"
        subtitle="Découvrez les professionnels d’Archicarte SARL qui mettent leur expertise, leur savoir-faire et leur engagement au service de la réussite de vos projets."
      />
      <DataRenderer
        data={data?.data}
        isError={isError}
        isLoading={isFetching}
        title="Employee"
        loader={<ProductSkeleton />}
      >
        {(employees) => <EmployeeGrid employees={employees} />}
      </DataRenderer>
    </section>
  );
}

export default EmployeeSection;
