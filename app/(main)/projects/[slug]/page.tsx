import { projectDetails } from "@/constants/project-details";
import { getServerProject } from "@/features/projects/actions/getServerProject";
import ProjectDetailsPage from "@/features/projects/components/ProjectDetailsPage";
import { projectGeneratedMetadata } from "@/features/projects/metadata/projectGeneratedMetadata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const paramsId = await params;
  const data = await getServerProject(paramsId.slug);

  if (!data || !data.data) {
    return {
      title: `Project Not Found - ${projectDetails.projectName}`,
      description: "This blog data could not be found.",
    };
  }

  return projectGeneratedMetadata(data?.data[0]);
}

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const paramsId = await params;

  const data = await getServerProject(paramsId.slug);
  
  if ("status" in data && data.status === 404) {
    notFound();
  }
  return (
    <>
      <h1 className="sr-only">{data?.data[0].projectName}</h1>
      <ProjectDetailsPage projects={data} />
    </>
  );
}

export default page;
