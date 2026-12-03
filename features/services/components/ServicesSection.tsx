"use client";


import SectionHeading from "@/components/share/SectionHeading";
import Services from "./Services";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section-pad "
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <SectionHeading
          
          center
          eyebrow="Nos services"
          title="Des solutions complètes pour vos projets"
          
          subtitle="De la conception à la réalisation, nous vous accompagnons à chaque étape."
        />
      <Services />
      </div>
    </section>
  );
}
