"use client";

import SectionHeading from "@/components/share/SectionHeading";
import { useQuery } from "@tanstack/react-query";
import { getTestimonials } from "../actions/getTestimonials";
import { DataRenderer } from "@/components/index";

import Testimonials from "./Testimonials";
import TestimonialSkeleton from "./TestimonialSkeleton";

export default function TestimonialSection() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Testimonial"],
    queryFn: getTestimonials,
  });

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Témoignages"
          title="Ils nous font confiance"
          subtitle="La satisfaction de nos clients est au cœur de nos engagements. Découvrez leurs témoignages et leurs expériences avec PADRE BUILDING dans la réalisation de leurs projets de construction, d'ingénierie et de conception architecturale."
          center
        />
        <DataRenderer
          data={data?.data}
          isError={isError}
          isLoading={isFetching}
          title="testimonial"
          loader={<TestimonialSkeleton />}
        >
          {(testimonials) => <Testimonials testimonials={testimonials} />}
        </DataRenderer>
      </div>
    </section>
  );
}
