"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mountainY = useTransform(scrollYProgress, [0, 1], [40, -20]);
  const cloudLeftX = useTransform(scrollYProgress, [0, 1], [-10, 50]);
  const cloudRightX = useTransform(scrollYProgress, [0, 1], [10, -50]);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden">
      {/* ── Navy-to-cream transition ── */}
      <div className="h-20 bg-gradient-to-b from-navy-950 via-navy-900 to-cream-100" />

      {/* ── Main container ── */}
      <div className="relative bg-cream-100">
        {/* Text content — sits in clean cream space ABOVE the mountains */}
        <div className="relative z-30 pb-8 pt-8 text-center md:pb-12 md:pt-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-500 sm:text-xs"
          >
            The Himalayas are calling
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-bold leading-[1.1] text-navy-950 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Your Next Chapter
            <br />
            Begins Here
          </motion.h2>

          {/* Gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-5 h-[2px] w-16 origin-center bg-gradient-to-r from-transparent via-gold-500 to-transparent md:mt-6 md:w-20"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-navy-500 md:text-base"
          >
            Answer with your footsteps. Explore our curated expeditions
            across the world&apos;s greatest mountain range.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-7 md:mt-8"
          >
            <Link
              href="/treks"
              className="group inline-flex items-center gap-2.5 rounded-full bg-navy-950 px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow-xl shadow-navy-950/20 transition-all duration-300 hover:bg-navy-800 hover:shadow-2xl sm:text-xs"
            >
              Browse Expeditions
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* ── Mountain panorama — overlaps below the text ── */}
        <div className="relative -mt-4 md:-mt-8">
          <motion.div style={{ y: mountainY }} className="relative">
            <Image
              src="/images/newsletter/footermain.webp"
              alt="Himalayan mountain panorama"
              width={1920}
              height={600}
              className="relative z-10 w-full object-cover"
              priority={false}
            />

            {/* Cloud — left */}
            <motion.div
              className="absolute top-0 left-0 z-0 w-[30%] md:w-[22%]"
              style={{ x: cloudLeftX }}
              animate={isInView ? { x: [0, 40, 0] } : {}}
              transition={{
                repeat: Infinity,
                duration: 24,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/newsletter/cloud1.webp"
                alt=""
                width={480}
                height={200}
                className="w-full object-cover"
                aria-hidden
              />
            </motion.div>

            {/* Cloud — right */}
            <motion.div
              className="absolute top-0 right-0 z-20 w-[30%] md:w-[22%]"
              style={{ x: cloudRightX }}
              animate={isInView ? { x: [0, -40, 0] } : {}}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/newsletter/cloud2.webp"
                alt=""
                width={480}
                height={200}
                className="w-full object-cover"
                aria-hidden
              />
            </motion.div>
          </motion.div>

          {/* Fade into footer navy */}
          <div className="absolute bottom-0 left-0 right-0 z-30 h-24 bg-gradient-to-b from-transparent to-navy-950" />
        </div>
      </div>
    </section>
  );
}
