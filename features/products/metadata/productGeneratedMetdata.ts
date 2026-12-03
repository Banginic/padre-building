
import { METADATA_DETAILS } from "@/metadata/data";
import { ProductType } from "../types";


export function productGeneratedMetadata(product: ProductType) {
  const fullUrl = `${METADATA_DETAILS.projectInfo.url}/products/${product.slug}`;
  const image = product.photo|| `${METADATA_DETAILS.projectInfo.url}/logo.png`;
  const author = METADATA_DETAILS.projectInfo.author;

  return {
    title: `${product.name} - ${METADATA_DETAILS.projectInfo.name}`,
    description: product.description.slice(0, 150),
    alternates: {
      canonical: `/products/${product.slug}`,
    },

    openGraph: {
      type: "article",
      title: `${product.name} - ${METADATA_DETAILS.projectInfo.name}`,
      description: product.description.slice(0, 150),
      url: fullUrl,
      siteName: METADATA_DETAILS.projectInfo.name,
      publishedTime: new Date(),
      authors: [author],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${product.name} - ${METADATA_DETAILS.projectInfo.name}`,
        },
      ],
    },
  };
}
