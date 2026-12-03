"use client";

import { placeholdeImage } from "@/assets/photos";
import SectionHeading from "@/components/share/SectionHeading";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

function ProductSectionIntro() {
  const fade = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65 },
  };
  return (
    <section id="design" className="section-pad bg-design text-brand-light">
      <div className="mx-auto grid max-w-[1380px] items-center gap-14 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            light
            eyebrow="Une branche de All In One Construction"
            title="Donnez du caractère à vos espaces."
            subtitle="All In One Design est notre pôle créatif dédié à la fabrication de meubles et à la décoration. Des pièces pensées pour vos usages, dessinées pour durer."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Fabrication de meubles",
              "Mobilier sur mesure",
              "Éléments de décoration",
              "Aménagement intérieur",
              "Pièces personnalisées",
            ].map((item) => (
              <span
                key={item}
                className="border border-border/20 px-4 py-2 text-xs text-accent/80"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="default">
              <Link href="/products">Découvrir nos créations</Link>
            </Button>
            <Button asChild variant="outline" className="text-background">
              <Link href="/products">Voir la boutique</Link>
            </Button>
          </div>
        </div>
        <motion.div {...fade} className="relative">
          <Image
            src={'/images/product1.jpg'}
            alt="Mobilier sur mesure All In One Design"
            width={1600}
            height={1200}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute -bottom-4 -left-4 hidden h-28 w-28 border-b border-l border-primary md:block" />
        </motion.div>
      </div>
    </section>
  );
}

export default ProductSectionIntro;
