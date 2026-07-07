"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative pt-14 pb-24 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-t from-[#FAF6EE] via-[#FDFBF7] to-[#FDFBF7] border-t border-[#D4AF37]/30 text-center">
      <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-4 flex flex-col items-center"
        >
          <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#D4AF37]" viewBox="0 0 100 100" fill="none">
            <motion.path
              animate={{
                d: [
                  "M50 20 Q58 35 50 50 Q42 35 50 20 Z",
                  "M50 16 Q60 35 50 50 Q40 35 50 16 Z",
                  "M50 20 Q58 35 50 50 Q42 35 50 20 Z",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              fill="url(#flameGrad)"
            />
            <path d="M25 55 Q50 85 75 55 L70 50 Q50 65 30 50 Z" fill="url(#goldBase)" />
            <ellipse cx="50" cy="52" rx="23" ry="5" fill="#B38B38" />
            <defs>
              <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#FCF6BA" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <linearGradient id="goldBase" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#BF953F" />
                <stop offset="50%" stopColor="#FCF6BA" />
                <stop offset="100%" stopColor="#AA771C" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-[10px] font-serif tracking-[0.25em] uppercase text-[#997A15] mt-1 font-semibold">
            Sacred Light • पवित्र ज्योति
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1E1A14] tracking-wider uppercase">
            Thank You
          </h2>
          <p className="text-base sm:text-xl font-serif font-bold text-[#6A1B29] mt-0.5">
            ॥ धन्यवाद (हार्दिक आभार) ॥
          </p>
          <p className="text-xs sm:text-base font-serif italic text-[#5C5549] max-w-md mx-auto mt-2">
            Looking forward to celebrating with you.
          </p>
          <p className="text-xs font-serif font-semibold text-[#997A15] mt-0.5">
            यहाँहरूको उपस्थिति हाम्रो लागि गौरवको विषय हुनेछ।
          </p>
        </motion.div>

        <div className="mt-3 font-serif text-[#997A15] tracking-widest text-xs uppercase font-bold">
          <span>Abhishek &amp; Manisha • 12th July 2026 (२०८३ आषाढ २८)</span>
        </div>

        <div className="mt-6 w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        <div className="mt-3 text-[10px] font-sans text-[#5C5549] tracking-wider px-2">
          Designed with Divine Elegance &amp; Love • Auspicious Wedding Experience
        </div>
      </div>
    </footer>
  );
}
