import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "Blog - Conseils en topographie et géotechnique au Cameroun",
  description:
    "Articles, guides et conseils d'experts sur la topographie, le bornage, la géotechnique, le drone et la cartographie au Cameroun. Le blog d'Archicarte SARL.",
  path: "/blogs",
  ogDescription:
    "Lisez les articles d'Archicarte SARL : guides pratiques et conseils sur la topographie foncière, l'architecture & VRD, la géotechnique, l'imagerie drone et la cartographie au Cameroun.",
  twitterDescription:
    "Le blog d'Archicarte SARL : conseils d'experts en topographie, géotechnique, drone et cartographie au Cameroun.",
};
export const BlogMetadata = createPageMetadata(metadataDetails);
