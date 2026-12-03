"use client";
import { motion } from "framer-motion";
import { DataRenderer,  } from "@/components/index";
import { AutoScrollSection } from "./AutoScrollSection";
import { useQuery } from "@tanstack/react-query";
import { getPartners } from "../actions/getPartners";
import PartnerSkeleton from "./PartnerSkeleton";
import SectionHeading from "@/components/share/SectionHeading";

function Partners() {
  const { isFetching, data, isError } = useQuery({
    queryKey: ["Partner"],
    queryFn: getPartners,
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ amount: 0.2, once: true }}
      className="p-5 relative backdrop-blur-sm   overflow-hidden rounded-md w-full py-8 mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.1, once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className=" mx-auto px-4 mb-12"
      >
        <SectionHeading
        center
          title="Nos Partenaires"
          subtitle="Nous collaborons avec des partenaires de confiance pour vous offrir des équipements de qualité et des solutions adaptées à vos projets."
        />
        
      </motion.div>
      <div>
        <DataRenderer
          data={data?.data}
          title="partner"
          isError={isError}
          isLoading={isFetching}
          loader={<PartnerSkeleton />}
        >
          {(partners) => <AutoScrollSection partners={partners} />}
        </DataRenderer>
      </div>
    </motion.section>
  );
}

export default Partners;
