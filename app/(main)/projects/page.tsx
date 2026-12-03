export const revalidate = 86400;
import { ProjectMetadata } from "@/features/projects/metadata/projectMetadata";
import ProjectsPage from "@/features/projects/components/ProjectsPage";
import { ProjectSearchParamsType } from "@/features/projects/types";
import { getServerProjects } from "@/features/projects/actions/getServerProjects";
import { Title } from "@/components/index";

export const metadata = ProjectMetadata;
async function page({
  searchParams,
}: {
  searchParams: Promise<ProjectSearchParamsType>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page || 1,
    limit: queries.limit || 12,
    category: queries.category || "",
    subcategory: queries.subcategory || "",
  };
  const data = await getServerProjects(params);

  return (
    <div className="min-h-screen py-16  2xl:py-24  max-w-7xl mx-auto px-2 ">
      <div>
        <Title message="Nos Projets & Réalisations" />
        <p className="subtitle text-muted-foreground max-w-3xl text-center mx-auto my-4">
          Découvrez les projets réalisés par Archicarte SARL, illustrant notre
          expertise, notre savoir-faire technique et notre engagement envers la
          qualité et l’excellence.
        </p>
      </div>
      {/* <ProjectsPage projects={data} /> */}
    </div>
  );
}

export default page;
