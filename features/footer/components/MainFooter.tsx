"use client";
import Link from "next/link";
import { Logo, SocialLinks } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { projectDetails } from "@/constants/project-details";
import { getProfile } from "@/features/profiles/actions/getProfile";
import DeveloperLink from "./DeveloperLink";

const MainFooter = () => {
  const { data } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
  const PROJECT_DATA = data?.data[0] || projectDetails;

  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL!;

  return (
    <footer className="border-t rounded-t-2xl border-accent bg-accent-foreground  page-text">
      <div className="max-w-7xl flex flex-col mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Brand band — full width, own row */}
        <div className="flex flex-col gap-4 justify-center items-center pb-12 ">
          <Logo logoSize={'h-14 w-30 lg:h-18 lg:w-32'}  textSize="text-xl lg:text-2xl mb-2" />

          <SocialLinks profile={data?.data[0]} />
        </div>

        {/* Bottom bar */}
        <div className="border-t border-accent/60 pt-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="text-primary-foreground text-xs text-center md:text-left">
            <Link
              href={adminUrl}
              className="hover:text-white transition-colors"
            >
              {" "}
              © {new Date().getFullYear()}{" "}
            </Link>{" "}
            {PROJECT_DATA.projectName}. Tous droits réservés
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
            <Link
              href="/faq"
              className="text-primary-foreground hover:text-golden transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/footer/privacy"
              className="text-primary-foreground hover:text-golden transition-colors"
            >
              Politique de confidentialité
            </Link>
            <Link
              href="/footer/terms"
              className="text-primary-foreground hover:text-golden transition-colors"
            >
              Conditions d’utilisation
            </Link>
            <Link
              href="/footer/cookies"
              className="text-primary-foreground hover:text-golden transition-colors"
            >
                Politique relative aux cookies
            </Link>
          </div>
        </div>
        <DeveloperLink />
      </div>
    </footer>
  );
};

export default MainFooter;
