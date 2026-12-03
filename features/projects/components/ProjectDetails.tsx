"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import ShareLink from "@/components/share/ShareLink";
import { Back } from "@/components/index";
import ImageSlider from "@/lib/ImageSlider";
import { ProjectType } from "../types";
import { extractPhotos } from "../lib/extractPhotos";

function ProjectDetails({ projects }: { projects: ProjectType[] }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const project = projects[0];
  if (!project) return null;

  const photos = extractPhotos(project.photos);
  const created = new Date(project.createdAt);

  const meta = [
    {
      label: "Date",
      value: created.toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      }),
    },
    ...(photos.length > 0
      ? [
          {
            label: "Photos",
            value: `${photos.length} ${photos.length === 1 ? "image" : "images"}`,
          },
        ]
      : []),
  ];

  return (
    <article className="relative">
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 md:px-6">
        {/* Top bar: navigation left, share right */}
        <div className="flex items-center justify-between gap-4">
     
          <ShareLink link={pathname} title={project.projectName} />
        </div>

        {/* Title: the type is the lead before the image */}
        <header className="mt-10 md:mt-14">
          <p className="max-w-3xl text-balance text-2xl font-semibold leading-[1.05] tracking-tight md:text-4xl ">
            {project.projectName}
          </p>
        </header>

        {/* Gallery: single entrance moment for the page */}
        {photos.length > 0 && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-8 h-72 w-full max-w-2xl mx-auto overflow-hidden rounded-3xl bg-muted md:mt-10 md:h-[28rem] lg:h-[26rem] 2xl:h-[34rem]"
          >
            <ImageSlider photos={photos} />
          </motion.div>
        )}

        {/* Details: facts on the left, description on the right */}
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-5 lg:grid-cols-1">
            {meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="text-base font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="border-t pt-5">
            <p className="max-w-2xl whitespace-pre-line text-lg leading-8 text-foreground/80 md:text-xl md:leading-9">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      <hr className="mx-auto h-px w-4/5 rounded-full border-0 bg-accent/50" />
    </article>
  );
}

export default ProjectDetails;