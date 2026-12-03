"use client";

import { placeholdeImage } from "@/assets/photos";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectType } from "../types";
import { Button } from "@/components/ui/button";

function ProjectCard({ project }: { project: ProjectType }) {
  const cover = project.photos?.[0]?.photo ?? placeholdeImage;

  return (
    <article className="group h-full">
      <div
        className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card
          transition-[transform,box-shadow,border-color] duration-300
          hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
          focus-visible:ring-offset-2 focus-visible:ring-offset-background
          motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        {/* Cover image */}
        <div className="relative w-full h-52 lg:h-54 overflow-hidden bg-muted">
          <Image
            alt={`Banginic ${project.projectName} project`}
            src={cover}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out
              group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        </div>

        {/* Content */}
        <div className="relative flex flex-1 flex-col px-5 pb-5 pt-10 text-left">
          <div className="space-y-1">
            <h2 className="card-title">{project.projectName}</h2>
          </div>
          <p className="page-text mt-2 line-clamp-3 text-muted-foreground">
            {project.description}
          </p>

          <Button variant={'secondary'} asChild>
            <Link
              href={`/projects/${project.slug}`}
              className="w-full text-sm font-medium text-accent-foreground mt-4"
            >
              Voir plus
              <ArrowRight
                className="size-4 transition-transform duration-300
                group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
