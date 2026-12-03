import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "FAQ - Questions fréquentes sur la construction et le génie civil",
  description:
    "Toutes les réponses à vos questions sur la construction de bâtiments, le génie civil, la rénovation, les travaux publics et nos services chez PADRE BUILDING.",
  path: "/faq",
  ogDescription:
    "Découvrez les réponses aux questions fréquentes sur les services de PADRE BUILDING : construction, bâtiment, génie civil, rénovation et travaux publics.",
  twitterDescription:
    "Vos questions sur la construction, le bâtiment, le génie civil et les travaux publics. Retrouvez les réponses de PADRE BUILDING.",
};
export const FaqMetadata = createPageMetadata(metadataDetails);
