import { serverFetch } from "@/components/index";
import { Metadata } from "next";
import { BlogTypes } from "@/features/blogs/types";
import BlogDetailsPage from "@/features/blogs/components/BlogDetailsPage";
import { notFound } from "next/navigation";
import { projectDetails } from "@/constants/project-details";
import { generateBlogMetadata } from "@/features/blogs/metadata/generateBlogMetadata";

async function getBlog(slug: string) {
  const data = await serverFetch<BlogTypes>({
    endpoint: `/blogs/${slug}`,
    method: "GET",
    title: "Blog",
  });
  if (!data.data) {
    return null;
  }
  return {
    id: data?.data[0].id,
    title: data?.data[0].title,
    photo: data?.data[0].photo,
    author: data?.data[0].author,
    slug: data?.data[0].slug,
    body: data?.data[0].body,
    createdAt: data?.data[0].createdAt,
    updatedAt: data?.data[0].updatedAt,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const id = (await params).slug;
  const data = await getBlog(id);

  if (!data) {
    return {
      title: `Blog Not Found - ${projectDetails.projectName}`,
      description: "This blog data could not be found.",
    };
  }

  return generateBlogMetadata(data);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const data = await serverFetch<BlogTypes>({
    endpoint: `/blogs/${slug}`,
    method: "GET",
    title: "Blog",
  });

  if ("status" in data && data.status === 404) {
    notFound();
  }

  return (
    <>
      <h1 className="sr-only">{data?.data[0].title}</h1>
      <BlogDetailsPage blogs={data?.data} />
    </>
  );
}
