import { ProjectType } from "../types";
import ProjectCard from "./ProjectCard";

function ProjectGrid({ projects }: { projects: ProjectType[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard  project={project} />
        </li>
      ))}
    </ul>
  );
}

export default ProjectGrid;
