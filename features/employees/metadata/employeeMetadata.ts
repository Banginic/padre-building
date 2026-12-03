import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "Notre équipe - Archicarte SARL, Topographie au Cameroun",
  description:
    "Rencontrez l'équipe d'Archicarte SARL : topographes, ingénieurs, architectes et techniciens experts en topographie, VRD, géotechnique et cartographie au Cameroun.",
  path: "/employees",
  ogDescription:
    "Découvrez les experts d'Archicarte SARL : topographes, ingénieurs et architectes au service de vos projets de topographie, VRD, géotechnique, drone et cartographie au Cameroun.",
  twitterDescription:
    "L'équipe d'Archicarte SARL : topographes, ingénieurs et architectes experts au Cameroun.",
};

export const EmployeeMetadata = createPageMetadata(metadataDetails);
