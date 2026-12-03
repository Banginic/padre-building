export const websiteURL = process.env.BASE_URL!;

export const METADATA_DETAILS = {
  projectInfo: {
    name: "Padre Building Services",
    author: "Padre Building Services",
    url: websiteURL,
    logo: `${websiteURL}/logo.png`,
    image: `${websiteURL}/og-image.png`,
    projectDescription:
      "PADRE BUILDING – Votre partenaire de confiance en construction, bâtiment et travaux publics. Découvrez notre expertise et nos solutions pour concrétiser vos projets.",
  },

  entityType: "Organization" as "Person" | "Organization",

  socialMediaLinks: {
    facebook: "https://web.facebook.com/p/Archicarte-IMMO-GROUP-61591233737858",
    instagram: undefined,
    tiktok: undefined,
    linkedin: "https://www.linkedin.com/in/archicarte-sarl-062120381",
    x: undefined,
    youtube: undefined,
    twitterHandle: undefined, //e.g @banginic
    youtubeChannelID: undefined
  },
};
