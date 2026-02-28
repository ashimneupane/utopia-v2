"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Mountain } from "lucide-react";
import Badge from "./Badge";
import StarRating from "./StarRating";

export interface TrekCardData {
  slug: string;
  name: string;
  region: string;
  difficulty: string;
  duration: number;
  maxAltitude: number;
  price: number;
  heroImage: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
}

interface TrekCardProps {
  trek: TrekCardData;
  index?: number;
}

export default function TrekCard({ trek, index = 0 }: TrekCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/treks/${trek.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-2xl group-hover:shadow-navy-900/30">
          {/* Full image background */}
          <Image
            src={trek.heroImage}
            alt={trek.name}
            fill
            className="object-cover transition-all duration-700 group-hover:brightness-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent transition-opacity duration-500 group-hover:from-navy-950/80" />

          {/* Region badge - top left */}
          <div className="absolute left-4 top-4">
            <Badge label={trek.region} />
          </div>

          {/* Content overlay - bottom */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            {/* Star rating */}
            <div className="mb-2 flex items-center gap-2">
              <StarRating rating={trek.rating} size={14} />
              <span className="text-xs text-white/70">
                ({trek.reviewCount})
              </span>
            </div>

            {/* Trek name */}
            <h3
              className="text-xl font-bold leading-tight text-white sm:text-2xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {trek.name}
            </h3>

            {/* Meta row */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex items-center gap-1">
                  <Clock size={14} className="text-gold-400" />
                  {trek.duration}d
                </span>
                <span className="flex items-center gap-1">
                  <Mountain size={14} className="text-gold-400" />
                  {trek.maxAltitude.toLocaleString()}m
                </span>
              </div>

              {/* Price */}
              <span className="text-lg font-bold text-gold-500">
                ${trek.price.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
