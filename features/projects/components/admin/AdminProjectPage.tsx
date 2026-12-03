import {
  AppPagination,
  DataRenderer,
  TableSkeleton,
  Title,
} from "@/components/index";
import { getProjects } from "../../actions/getProjects";
import { ProjectSearchParamsType } from "../../types";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import ProjectForm from "../../forms/ProjectForm";
import AdminProjectCard from "./AdminProjectCard";
import { useTranslation } from "react-i18next";

function AdminProjectPage({ params }: { params: ProjectSearchParamsType }) {
  const [showForm, setForm] = useState(false);
  const {t} = useTranslation('projects')

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Admin", "Project", params],
    queryFn: () => getProjects(params),
  });
  
  return (
    <div className="w-[98%] max-w-2xl mx-auto py-16 px-4">
      <Title message={t('projects')} />
      <section className="flex mt-8 justify-end items-end gap-4 lg:gap-8">
    
        <Button onClick={() => setForm(true)} >
          <PlusCircle />
          {t('addProject')}
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="Projects"
          loader={<TableSkeleton />}
        >
          {(projects) => (
            <ul className="flex flex-col gap-2">
              {projects.map((project, index) => (
                <li key={index}>
                  <AdminProjectCard project={project} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
        <>
          {data?.pagination && (
            <AppPagination
              page={data?.pagination.page}
              totalPages={data?.pagination.totalPages}
            />
          )}
        </>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl overflow-y-auto bg-background/20 grid place-items-center py-8">
            <ProjectForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminProjectPage;
