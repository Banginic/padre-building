"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

import PartnerCard from "../components/PartnerCard";
import { PartnerType } from "../types";

export const AutoScrollSection = ({ partners }: { partners: PartnerType[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5;

    const scroll = () => {
      scrollAmount += scrollSpeed;

      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft = scrollAmount;
      }
    };

    const intervalId = setInterval(scroll, 20);

    return () => clearInterval(intervalId);
  }, []);

  // Duplicate items for seamless loop
  const duplicatedPartners = [...partners, ...partners];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.1, once: true }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      className="w-full overflow-hidden py-8 2xl:mt-30 "
    >
   
      <div className="relative">
        {/* Left & Right Gradient Masks */}
        <div className="pointer-events-none absolute top-0 left-0 h-full w-32 bg-linear-to-r from-background/90 via-card/70 to-transparent z-10" />
        <div className="pointer-events-none absolute top-0 right-0 h-full w-16 bg-linear-to-l from-background/90 via-card/70 to-transparent z-10" />
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden relative mx-auto rounded-md"
          style={{ scrollBehavior: "auto" }}
        >
          {duplicatedPartners.map((item, index) => (
            <PartnerCard key={`${item}-${index}`} partner={item} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
