"use client";
import { ProjectTypes } from "../types";
import DataRenderer from "@/components/share/DataRenderer";
import ProjectGrid from "./ProjectGrid";
import ProjectSkeleton from "./ProjectSkeleton";
import AppPagination from "@/components/share/AppPagination";

const ProjectsPage = ({ projects }: { projects: ProjectTypes }) => {
  return (
    <div>
      <div className="mt-12 ">
        {
          <DataRenderer
            data={projects?.data}
            title="Projects"
            loader={<ProjectSkeleton />}
            isError={!projects}
          >
            {(projects) => <ProjectGrid projects={projects} />}
          </DataRenderer>
        }{" "}
        <>
          {projects?.pagination && (
            <AppPagination
              page={projects?.pagination?.page}
              totalPages={projects.pagination.totalPages}
            />
          )}
        </>
      </div>
    </div>
  );
};

export default ProjectsPage;
