import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../actions/getProjects";
import { DataRenderer } from "@/components/index";
import ProjectGrid from "./ProjectGrid";
import ProjectSkeleton from "./ProjectSkeleton";

function FeaturedProjects({ category, exclusion }: { category: string, exclusion: string }) {
  const { data, isFetching, isError } = useQuery({
    queryKey: [category, exclusion ],
    queryFn: () => getProjects({ category, exclusion, limit: 3 }),
  });
  return (
    <div className="py-24 max-w-7xl mx-auto px-2">
      <section className="p-2 max-w-xl mx-auto">
        <h3 className="text-center page-title mb-2">Similar Projects</h3>
        <p className="text-muted-foreground text-center subtitle">
          Every project is built with performance, modern design, and user
          experience at its core, tailored to meet each client's unique goals.
        </p>
      </section>
      <section className="mt-12">
        <DataRenderer
          title="Featured project"
          data={data?.data}
          isError={isError}
          isLoading={isFetching}
          loader={<ProjectSkeleton />}
        >
          {(projects) => <ProjectGrid projects={projects} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default FeaturedProjects;
