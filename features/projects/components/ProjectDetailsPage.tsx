"use client";
import ProjectDetails from "./ProjectDetails";
import DataRenderer from "@/components/share/DataRenderer";
import { ProjectTypes } from "../types";

function ProjectDetailsPage({ projects }: { projects: ProjectTypes }) {
  return (
    <div className="min-h-screen py-8 ">
      <section className="mt-12">
        <DataRenderer
          isError={!projects}
          data={projects?.data}
          title="Project details"
          // renderBack
        >
          {(projects) => <ProjectDetails projects={projects} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default ProjectDetailsPage;
