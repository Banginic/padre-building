import { BlogType } from "../types";
import { METADATA_DETAILS } from "@/metadata/data";

export function generateBlogMetadata(blog: BlogType) {
  const fullUrl = `${METADATA_DETAILS.projectInfo.url}/blogs/${blog.slug}`;
  const image = blog.photo || `${METADATA_DETAILS.projectInfo.url}/logo.png`;
  const author = METADATA_DETAILS.projectInfo.author;

  return {
    title: `${blog.title} - ${METADATA_DETAILS.projectInfo.name}`,
    description: blog.body.slice(0, 150),
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },

    openGraph: {
      type: "article",
      title: `${blog.title} - ${METADATA_DETAILS.projectInfo.name}`,
      description: blog.body.slice(0, 150),
      url: fullUrl,
      siteName: METADATA_DETAILS.projectInfo.name,
      publishedTime: blog.createdAt,
      authors: [author],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${blog.title} - ${METADATA_DETAILS.projectInfo.name}`,
        },
      ],
    },
  };
}
