"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  imageUrl: string;
  title: string;
  subtitle?: string;
};

export function ParallaxSection({ imageUrl, title, subtitle }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white max-w-3xl px-6">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            {title}
          </h2>

          {subtitle && (
            <p className="text-xl opacity-90">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}