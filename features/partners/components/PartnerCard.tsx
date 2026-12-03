import Image from "next/image";
import { PartnerType } from "../types";

function PartnerCard({ partner }: { partner: PartnerType }) {
  return (
    <article className="group relative rounded-2xl shrink-0 text-center ">
      {/* Partner name */}
      <p
        className="
          hidden  md:block bottom-full  z-50 mb-2
         text-xs
          whitespace-nowrap
          rounded-lg border bg-accent/5 px-3 py-2 
           opacity-0 invisible
          transition-all duration-200
          group-hover:opacity-100 group-hover:visible
        "
      >
        {partner.name}
      </p>

      {/* Logo */}
      <div className="relative h-22 w-22 mx-auto cursor-pointer overflow-visible rounded-lg p-4 lg:h-32 lg:w-32">
        <Image
          fill
          src={partner.photo}
          alt={`Banginic partner: ${partner.name}`}
          className="object-contain grayscale transition duration-300 group-hover:grayscale-0"
          sizes="(max-width: 1024px) 88px, 128px"
        />
      </div>
    </article>
  );
}

export default PartnerCard;
