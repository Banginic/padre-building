import { Home, Sofa, Building2, Wrench, Info, Mail, HardHat, Drone } from "lucide-react";

export const mainNavlinks = [
  { label: "Boutique", href: "/products" },
  { label: "Projets", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "À propos", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export const mainSidelinks = [
  { label: "Accueil", href: "/", Icon: Home },
  { label: "Boutique", href: "/products", Icon: Drone },
  { label: "Projets", href: "/projects", Icon: HardHat },
  { label: "Services", href: "/services", Icon: Wrench },
  { label: "À propos", href: "/about-us", Icon: Info },
  { label: "Contact", href: "/contact-us", Icon: Mail },
];
