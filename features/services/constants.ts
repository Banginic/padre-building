import {
  Building2,
  Compass,
  LucideIcon,
  Ruler,
   MapPinned,
  HardHat,
  Drone,
} from "lucide-react";
import { StaticImageData } from "next/image";

import topographyImage from "@/public/services/topography.jpeg";
import landSurveyImage from "@/public/services/landsurvey.png";
import architectureImage from "@/public/services/architecture.jpeg";
import geotechnicalImage from "@/public/services/geotechnic.png";
import droneImage from "@/public/services/drone.png";
import equipmentRentalImage from "@/public/services/equipements.jpeg";


export interface Service {
  id: string;
  slug: string;

  image: StaticImageData;
  icon: LucideIcon;

  title: string;
  subtitle: string;

  description: string;
  longDescription: string;

  features: string[];
  benefits: string[];

  process: {
    step: number;
    title: string;
    description: string;
  }[];

  gallery?: StaticImageData[];

  ctaTitle: string;
  ctaDescription: string;
}



export const SERVICES: Service[] = [
  {
    id: "1",
    slug: "topographie",
    image: topographyImage,
    icon: Compass,
    title: "Topographie",
    subtitle: "Des mesures précises pour des projets maîtrisés",
    description:
      "Nous réalisons des levés topographiques précis pour fournir les données indispensables à la conception, à la planification et à l'exécution de vos projets de construction et d'aménagement.",
    longDescription:
      "Archicarte SARL accompagne les particuliers, les entreprises, les bureaux d'études et les professionnels du BTP dans leurs travaux topographiques. Grâce à des équipements de mesure performants et à notre expertise technique, nous collectons et traitons les données du terrain afin de produire des plans fiables pour vos décisions et vos projets.",
    features: [
      "Levés topographiques de terrains",
      "Mesures de distances, angles et altitudes",
      "Établissement de plans topographiques",
      "Calculs de superficies et de volumes",
      "Implantation de bâtiments et d'ouvrages",
      "Collecte et traitement de données topographiques",
    ],
    benefits: [
      "Des données précises pour vos études techniques",
      "Une meilleure planification des travaux",
      "Une réduction des erreurs d'implantation",
      "Des documents adaptés aux besoins de votre projet",
    ],
    process: [
      {
        step: 1,
        title: "Analyse du besoin",
        description:
          "Nous étudions votre projet, vos objectifs et les données nécessaires à la réalisation des travaux topographiques.",
      },
      {
        step: 2,
        title: "Intervention sur le terrain",
        description:
          "Nous effectuons les mesures et relevés nécessaires à l'aide d'équipements topographiques adaptés.",
      },
      {
        step: 3,
        title: "Traitement des données",
        description:
          "Les données recueillies sont analysées et traitées afin de produire des résultats cohérents et exploitables.",
      },
      {
        step: 4,
        title: "Livraison des résultats",
        description:
          "Nous vous remettons les plans et documents techniques correspondant aux besoins définis pour votre projet.",
      },
    ],
    ctaTitle: "Besoin de relevés topographiques précis ?",
    ctaDescription:
      "Contactez Archicarte SARL pour discuter de votre projet et obtenir une solution topographique adaptée à vos besoins.",
  },

  {
    id: "2",
    slug: "topographie-fonciere",
    image: landSurveyImage,
    icon: MapPinned,
    title: "Topographie foncière",
    subtitle: "Maîtrisez les limites et les caractéristiques de votre terrain",
    description:
      "Nous vous accompagnons dans la collecte des données et la réalisation des travaux topographiques liés aux terrains, à leur délimitation et à la préparation de vos projets fonciers.",
    longDescription:
      "La topographie foncière permet de mieux connaître la configuration d'un terrain et de disposer de données techniques utiles à sa gestion et à son aménagement. Archicarte SARL intervient dans les relevés, les mesures et la production de plans nécessaires aux projets fonciers, en tenant compte des documents disponibles et des exigences propres à chaque mission.",
    features: [
      "Relevés de terrains et de parcelles",
      "Mesure et calcul des superficies",
      "Établissement de plans parcellaires",
      "Identification des caractéristiques physiques du terrain",
      "Préparation de données pour les projets fonciers",
      "Assistance technique pour les opérations de terrain",
    ],
    benefits: [
      "Une meilleure connaissance de votre terrain",
      "Des données utiles à la préparation de vos projets",
      "Une représentation claire des parcelles",
      "Une meilleure préparation des opérations foncières",
    ],
    process: [
      {
        step: 1,
        title: "Étude des documents",
        description:
          "Nous examinons les documents disponibles et définissons les besoins techniques de votre mission foncière.",
      },
      {
        step: 2,
        title: "Relevés sur le terrain",
        description:
          "Nous effectuons les mesures nécessaires pour relever les caractéristiques et la configuration du terrain.",
      },
      {
        step: 3,
        title: "Analyse et établissement des plans",
        description:
          "Nous traitons les données collectées pour préparer les plans et les documents techniques convenus.",
      },
      {
        step: 4,
        title: "Remise des livrables",
        description:
          "Nous vous transmettons les résultats de la mission pour vous aider à préparer les prochaines étapes de votre projet.",
      },
    ],
    ctaTitle: "Vous avez un projet foncier ?",
    ctaDescription:
      "Faites appel à Archicarte SARL pour vos relevés de terrain et vos besoins en topographie foncière.",
  },

  {
    id: "3",
    slug: "architecture-vrd",
    image: architectureImage,
    icon: Building2,
    title: "Architecture & VRD",
    subtitle: "Concevoir des espaces fonctionnels et durables",
    description:
      "Nous proposons des solutions de conception architecturale et d'études de voirie et réseaux divers (VRD) pour accompagner vos projets de construction et d'aménagement.",
    longDescription:
      "Archicarte SARL accompagne les maîtres d'ouvrage, les particuliers et les professionnels dans la préparation de leurs projets architecturaux et d'aménagement. De la conception des espaces à l'organisation des accès et des réseaux extérieurs, nous contribuons à développer des solutions cohérentes avec les contraintes techniques, fonctionnelles et environnementales du site.",
    features: [
      "Conception de plans architecturaux",
      "Études et plans d'aménagement",
      "Modélisation et visualisation 3D",
      "Études de voirie et d'accès",
      "Conception des réseaux extérieurs",
      "Préparation de documents techniques de projet",
    ],
    benefits: [
      "Une meilleure visualisation de votre projet",
      "Une utilisation optimisée des espaces",
      "Une coordination améliorée des aménagements",
      "Des solutions adaptées aux contraintes du site",
    ],
    process: [
      {
        step: 1,
        title: "Définition du projet",
        description:
          "Nous recueillons vos besoins, analysons le site et identifions les contraintes qui influencent la conception.",
      },
      {
        step: 2,
        title: "Études et conception",
        description:
          "Nous élaborons les propositions architecturales et les solutions d'aménagement adaptées au projet.",
      },
      {
        step: 3,
        title: "Développement technique",
        description:
          "Nous préparons les plans et les documents techniques nécessaires selon la mission convenue.",
      },
      {
        step: 4,
        title: "Présentation des livrables",
        description:
          "Nous vous présentons les documents produits pour validation et poursuite du projet.",
      },
    ],
    ctaTitle: "Concrétisez votre projet de construction",
    ctaDescription:
      "Échangez avec notre équipe pour étudier vos besoins en architecture, aménagement et VRD.",
  },

  {
    id: "4",
    slug: "geotechnique-expertise-immobiliere",
    image: geotechnicalImage,
    icon: HardHat,
    title: "Géotechnique & expertise immobilière",
    subtitle: "Comprendre le terrain et évaluer votre patrimoine",
    description:
      "Nous vous accompagnons dans les études géotechniques et les missions d'expertise immobilière adaptées à vos projets de construction, d'acquisition et d'aménagement.",
    longDescription:
      "La connaissance des caractéristiques du sol et l'évaluation d'un bien immobilier constituent des étapes importantes dans la préparation de nombreux projets. Archicarte SARL propose un accompagnement technique adapté à la nature de chaque mission, afin d'aider ses clients à mieux comprendre les contraintes du terrain et à disposer d'informations utiles sur leurs biens immobiliers.",
    features: [
      "Études et investigations géotechniques",
      "Reconnaissance des caractéristiques du sol",
      "Collecte de données pour les études de fondations",
      "Évaluation technique de biens immobiliers",
      "Analyse de l'état apparent des constructions",
      "Rapports et documents techniques selon la mission",
    ],
    benefits: [
      "Une meilleure compréhension des contraintes du sol",
      "Des informations utiles à la préparation des fondations",
      "Une meilleure appréciation de l'état d'un bien",
      "Une prise de décision mieux informée",
    ],
    process: [
      {
        step: 1,
        title: "Analyse de la demande",
        description:
          "Nous définissons les objectifs de la mission et identifions les investigations ou évaluations nécessaires.",
      },
      {
        step: 2,
        title: "Visite et investigations",
        description:
          "Nous réalisons les observations et investigations prévues dans le cadre de la mission.",
      },
      {
        step: 3,
        title: "Analyse des résultats",
        description:
          "Nous examinons les données disponibles afin d'établir les conclusions correspondant au périmètre de l'étude.",
      },
      {
        step: 4,
        title: "Rapport technique",
        description:
          "Nous préparons et remettons les résultats et recommandations relevant de la mission confiée.",
      },
    ],
    ctaTitle: "Préparez votre projet sur des bases solides",
    ctaDescription:
      "Contactez Archicarte SARL pour discuter de vos besoins en géotechnique ou en expertise immobilière.",
  },

  {
    id: "5",
    slug: "imagerie-drone-cartographie",
    image: droneImage,
    icon: Drone,
    title: "Imagerie drone & cartographie",
    subtitle: "Une nouvelle perspective sur vos projets",
    description:
      "Nous exploitons l'imagerie aérienne et les données géospatiales pour documenter les sites, produire des représentations cartographiques et faciliter le suivi de vos projets.",
    longDescription:
      "L'imagerie par drone permet de collecter des informations visuelles et géographiques sur des zones étendues. Archicarte SARL utilise des solutions adaptées pour accompagner les missions de cartographie, de documentation de sites et de suivi de travaux. Selon les équipements, les conditions de vol et les caractéristiques de la mission, les données recueillies peuvent servir à produire des orthophotos, des modèles de terrain et d'autres livrables géospatiaux.",
    features: [
      "Prises de vues aériennes par drone",
      "Cartographie et documentation de sites",
      "Production d'orthophotos selon la mission",
      "Modélisation 3D de zones étudiées",
      "Suivi visuel de chantiers",
      "Collecte et traitement de données géospatiales",
    ],
    benefits: [
      "Une vue d'ensemble des sites étudiés",
      "Une documentation visuelle détaillée",
      "Un meilleur suivi de l'évolution des travaux",
      "Des données utiles à l'analyse et à la planification",
    ],
    process: [
      {
        step: 1,
        title: "Préparation de la mission",
        description:
          "Nous définissons la zone d'intervention, les objectifs de collecte et les livrables attendus.",
      },
      {
        step: 2,
        title: "Acquisition des images",
        description:
          "Nous réalisons la collecte des images et des données aériennes conformément aux conditions de la mission.",
      },
      {
        step: 3,
        title: "Traitement des données",
        description:
          "Nous traitons les données collectées pour produire les représentations visuelles et cartographiques convenues.",
      },
      {
        step: 4,
        title: "Livraison des résultats",
        description:
          "Nous transmettons les images, cartes ou autres livrables prévus dans le cadre du projet.",
      },
    ],
    ctaTitle: "Donnez une nouvelle dimension à vos projets",
    ctaDescription:
      "Contactez-nous pour vos besoins en imagerie aérienne, cartographie et documentation de sites par drone.",
  },

  {
    id: "6",
    slug: "location-appareils-topographiques",
    image: equipmentRentalImage,
    icon: Ruler,
    title: "Location d'appareils topographiques",
    subtitle: "Les bons équipements pour vos travaux de terrain",
    description:
      "Nous proposons des solutions de location d'appareils topographiques pour les professionnels et les entreprises ayant besoin d'équipements adaptés à leurs opérations de mesure et de levé.",
    longDescription:
      "Archicarte SARL accompagne les géomètres, ingénieurs, bureaux d'études, entreprises de construction et autres professionnels dans leurs besoins en équipements topographiques. La location permet d'accéder au matériel nécessaire pour une mission spécifique ou une période déterminée, selon la disponibilité des appareils et les conditions convenues.",
    features: [
      "Location de stations totales",
      "Location de récepteurs GPS et GNSS",
      "Location de niveaux topographiques",
      "Mise à disposition d'accessoires de mesure",
      "Orientation dans le choix des équipements",
      "Informations sur les conditions et durées de location",
    ],
    benefits: [
      "Un accès au matériel adapté à vos missions",
      "Une solution flexible selon la durée des travaux",
      "Une meilleure maîtrise des coûts d'équipement",
      "Un accompagnement dans le choix du matériel",
    ],
    process: [
      {
        step: 1,
        title: "Identification des besoins",
        description:
          "Nous déterminons le type d'appareil, les accessoires et la durée de location souhaités.",
      },
      {
        step: 2,
        title: "Vérification de la disponibilité",
        description:
          "Nous vérifions la disponibilité du matériel demandé et les conditions de mise à disposition.",
      },
      {
        step: 3,
        title: "Confirmation de la location",
        description:
          "Nous convenons des modalités, de la durée et des conditions de location.",
      },
      {
        step: 4,
        title: "Mise à disposition du matériel",
        description:
          "Nous organisons la remise du matériel selon les modalités convenues avec le client.",
      },
    ],
    ctaTitle: "Besoin d'un appareil topographique ?",
    ctaDescription:
      "Contactez Archicarte SARL pour vérifier la disponibilité de nos équipements et obtenir une offre de location adaptée à votre mission.",
  },
];