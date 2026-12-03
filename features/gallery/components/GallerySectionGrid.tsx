import { motion } from "framer-motion";
import { GalleryType } from "../types";
import { PhotoRow } from "./PhotoRow";
import { Users } from "lucide-react";

function GallerySectionGrid({ gallery }: { gallery: GalleryType[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.1, once: true }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      className=" bg-linear-to-b from-background via-accent/8 to-background rounded-2xl"
    >
  

      {/* Photo Rows */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2, once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="space-y-2"
      >
        <PhotoRow
          images={gallery}
          direction="left"
          label="Notre Galerie"
          icon={<Users className="w-4 h-4" />}
        />
      </motion.div>
    </motion.section>
  );
}

export default GallerySectionGrid;
