"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Artwork, getImageUrl } from "@/lib/api";
import { useState } from "react";

interface ArtworkCardProps {
  artwork: Artwork;
  index: number;
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function ArtworkCard({ artwork, index }: ArtworkCardProps) {
  return (
    <motion.div
      variants={item}
      className="group relative mb-6 break-inside-avoid overflow-hidden rounded-xl bg-secondary shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <Link href={`/artwork/${artwork.id}`}>
        <div className="relative aspect-auto w-full overflow-hidden">
          <motion.img
            src={getImageUrl(artwork.image_id, "600,")}
            alt={artwork.title}
            className="w-full h-auto object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out"
            whileHover={{ scale: 1.08 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <h3 className="text-xl font-serif font-bold text-primary line-clamp-2 mb-2">
              {artwork.title}
            </h3>
            <p className="text-sm text-gray-300 line-clamp-1 font-medium tracking-wide uppercase text-xs">
              {artwork.artist_display}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
