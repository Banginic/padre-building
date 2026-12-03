import { Service } from "../constants";
import { METADATA_DETAILS } from "@/metadata/data";

export function generateServiceMetadata(service: Service) {
  const fullUrl = `${METADATA_DETAILS.projectInfo.url}/services/${service.slug}`;
  const image =`${METADATA_DETAILS.projectInfo.url}/logo.png`;
  const author = METADATA_DETAILS.projectInfo.author;

  return {
    title: `${service.title} - ${METADATA_DETAILS.projectInfo.name}`,
    description: service.description.slice(0, 150),
    alternates: {
      canonical: `/services/${service.slug}`,
    },

    openGraph: {
      type: "article",
      title: `${service.title} - ${METADATA_DETAILS.projectInfo.name}`,
      description: service.description.slice(0, 150),
      url: fullUrl,
      siteName: METADATA_DETAILS.projectInfo.name,
      publishedTime: new Date(),
      authors: [author],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${service.title} - ${METADATA_DETAILS.projectInfo.name}`,
        },
      ],
    },
  };
}
