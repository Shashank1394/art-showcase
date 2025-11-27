"use client";

import { Artwork } from "@/lib/api";
import ArtworkCard from "./ArtworkCard";

import { motion } from "framer-motion";

interface MasonryGridProps {
  artworks: Artwork[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function MasonryGrid({ artworks }: MasonryGridProps) {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 p-4"
    >
      {artworks.map((artwork, index) => (
        <ArtworkCard key={artwork.id} artwork={artwork} index={index} />
      ))}
    </motion.div>
  );
}
