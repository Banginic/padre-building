import { ProjectType } from "@/features/projects/types";
import { METADATA_DETAILS } from "@/metadata/data";

export function projectGeneratedMetadata(project: ProjectType) {
  const websiteURL = METADATA_DETAILS.projectInfo.url;
  const fullUrl = `${websiteURL}/projects/${project.slug}`;
  const image = project.photos[0].photo || `${websiteURL}/logo.png`;
  const author = METADATA_DETAILS.projectInfo.author;
  const projectName = METADATA_DETAILS.projectInfo.name;

  return {
    title: `${project.projectName} - ${projectName}`,
    description: project.description.slice(0,150),
    alternates: {
      canonical: `/projects/${project.slug}`,
    },

    openGraph: {
      type: "article",
      title: `${project.projectName} - ${projectName}`,
      description: project.description.slice(0,150),
      url: fullUrl,
      siteName: projectName,
      publishedTime: project.createdAt,
      authors: [author],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${project.projectName} - ${projectName}`,
        },
      ],
    },

   


  
  };
}
