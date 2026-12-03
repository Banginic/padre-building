"use client";

import { motion } from "framer-motion";
import { SERVICES } from "../constants";
import { ServiceCard } from "./ServiceSectionCard";

export default function Services() {
  return (
    <div className="mt-14 grid  md:grid-cols-2 lg:grid-cols-3 gap-4">
      {SERVICES.map((service, i) => {
        const Icon = service.icon;
        return (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="group relative min-h-80 overflow-hidden "
          >
           
            <ServiceCard service={service}/>
          </motion.article>
        );
      })}
    </div>
  );
}
