import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "Actualités - Archicarte SARL, Topographie au Cameroun",
  description:
    "Suivez les actualités d'Archicarte SARL : projets réalisés, innovations en topographie, drone, cartographie, géotechnique et nouveautés du secteur au Cameroun.",
  path: "/news",
  ogDescription:
    "Découvrez les dernières actualités d'Archicarte SARL : nos projets, nos innovations en topographie, architecture & VRD, géotechnique, drone et cartographie au Cameroun.",
  twitterDescription:
    "Les actualités d'Archicarte SARL : projets, innovations et nouveautés en topographie, drone et cartographie au Cameroun.",
};
export const NewsMetadata = createPageMetadata(metadataDetails);
