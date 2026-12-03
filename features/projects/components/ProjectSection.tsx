"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectSkeleton from "./ProjectSkeleton";
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../actions/getProjects";
import DataRenderer from "@/components/share/DataRenderer";
import ProjectGrid from "./ProjectGrid";
import { motion } from "framer-motion";
import SectionHeading from "@/components/share/SectionHeading";

function ProjectSection() {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Project"],
    queryFn: () => getProjects({ limit: 6 }),
  });

  return (
    <section className={` py-16 px-2 lg:p-7 `}>
      <div className="flex flex-col justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.1, once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mx-auto px-4 mb-12 "
        >
          <SectionHeading
          center
            title="Nos Réalisations"
            subtitle="Explorez quelques-uns de nos projets qui témoignent de notre
            expertise technique, de notre précision et de notre engagement à
            fournir des solutions durables et de qualité."
          />
        </motion.div>
      </div>

      <div>
        <DataRenderer
          data={data?.data}
          title="Recent projects"
          isLoading={isFetching}
          isError={isError}
          loader={<ProjectSkeleton />}
        >
          {(projects) => <ProjectGrid projects={projects} />}
        </DataRenderer>
      </div>
      <div className="mx-auto my-12 flex " title="View more projects">
        <Link
          href="/projects"
          className="flex justify-center items-center  mx-auto"
        >
          <button className="gap-2 items-center px-6 rounded-lg lg:w-43 hover:w-52  text-nowrap overflow-hidden trans py-3 border font-semibold cursor-pointer hover:text-white hover:bg-black mx-auto flex border shadow-md  ">
            <p className="size-full flex items-center gap-2">
              Voir plus de projets
            </p>
            <ArrowUpRight />
          </button>
        </Link>
      </div>
    </section>
  );
}

export default ProjectSection;
