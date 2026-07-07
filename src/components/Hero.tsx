"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yTemple = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-12 pb-20 px-4 sm:px-6 paper-texture"
    >
      {/* Subtle Golden Rays Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] pointer-events-none overflow-hidden opacity-25">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[400px] bg-gradient-to-b from-[#FCF6BA] via-[#D4AF37]/15 to-transparent blur-2xl" />
      </div>

      {/* Animated Temple Silhouette at Bottom */}
      <motion.div
        style={{ y: yTemple }}
        className="absolute bottom-0 left-0 right-0 h-32 sm:h-48 pointer-events-none flex items-end justify-center opacity-20"
      >
        <svg
          className="w-full max-w-4xl h-full text-[#B38B38] fill-current"
          viewBox="0 0 1200 300"
          preserveAspectRatio="xMidYMax meet"
        >
          <path d="M450 300 L530 120 L670 120 L750 300 Z" />
          <path d="M510 120 L600 20 L690 120 Z" />
          <circle cx="600" cy="10" r="14" />
          <line x1="600" y1="10" x2="600" y2="-10" stroke="#BF953F" strokeWidth="4" />
          <path d="M550 300 Q600 220 650 300 Z" fill="#FDFBF7" />
          <rect x="0" y="280" width="1200" height="20" />
        </svg>
      </motion.div>

      {/* Main Content (Compact and Simple) */}
      <motion.div
        style={{ opacity: opacityText }}
        className="relative z-20 flex flex-col items-center text-center max-w-2xl mx-auto my-auto w-full"
      >
        {/* Sacred Mantra Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#FAF6EE]/90 mb-4 shadow-sm"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.2em] text-[#997A15] uppercase font-semibold">
            ॥ श्री गणेशाय नमः ॥
          </span>
        </motion.div>

        {/* Heading: Auspicious Wedding + Nepali */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4 w-full"
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-extrabold uppercase text-[#1E1A14] tracking-wider">
            <span className="gold-gradient-text block">Auspicious Wedding</span>
          </h1>
          <p className="text-lg sm:text-2xl font-serif font-bold text-[#6A1B29] mt-1 sm:mt-2 tracking-wide">
            ॥ शुभ विवाह ॥
          </p>
        </motion.div>

        {/* Subheading: Auspicious is Lord Vishnu... */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xs sm:text-sm font-serif italic text-[#5C5549] max-w-lg mx-auto mb-8 px-2"
        >
          <p>&ldquo;Auspicious is Lord Vishnu... Auspicious is He who has the Garuda as His emblem.&rdquo;</p>
          <p className="text-[11px] sm:text-xs text-[#997A15] not-italic mt-1 font-medium">
            (भगवान विष्णु कल्याणकारी हुनुहुन्छ... गरुडध्वज भगवान विष्णुलाई साष्टाङ्ग प्रणाम)
          </p>
        </motion.div>

        {/* Couple Names (Simple, Small & Clean) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 my-3 w-full">
          {/* ABHISHEK */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1E1A14] tracking-wider">
              ABHISHEK
            </h2>
            <p className="text-sm sm:text-base font-serif font-semibold text-[#6A1B29] mt-0.5">
              अभिषेक
            </p>
          </motion.div>

          {/* Heart Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/60 shadow-sm my-1 sm:my-0"
          >
            <span className="text-lg text-[#6A1B29]">❤</span>
          </motion.div>

          {/* MANISHA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1E1A14] tracking-wider">
              MANISHA
            </h2>
            <p className="text-sm sm:text-base font-serif font-semibold text-[#6A1B29] mt-0.5">
              मनीषा
            </p>
          </motion.div>
        </div>

        {/* Nepali Union Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-6 px-4 py-1.5 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/30"
        >
          <span className="text-xs sm:text-sm font-serif font-semibold text-[#997A15]">
            वर अभिषेक र वधू मनीषाको शुभ विवाह
          </span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 sm:mt-12 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] sm:text-xs font-serif tracking-widest uppercase text-[#997A15]">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-4 h-6 rounded-full border border-[#D4AF37]/60 flex items-start justify-center p-0.5"
          >
            <div className="w-1 h-1 rounded-full bg-[#D4AF37]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
