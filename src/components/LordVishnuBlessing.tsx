"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LordVishnuBlessing() {
  return (
    <section
      id="blessing"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#FAF6EE] to-[#FDFBF7]"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-tr from-[#D4AF37]/15 via-[#FCF6BA]/20 to-transparent blur-[80px] pointer-events-none" />

      {/* Swinging Temple Bells at top corners */}
      <div className="absolute top-0 left-4 sm:left-12 z-20 pointer-events-none">
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-10 sm:h-16 bg-gradient-to-b from-[#B38B38] to-[#D4AF37]" />
          <div className="animate-bell text-lg sm:text-2xl drop-shadow">🔔</div>
        </div>
      </div>
      <div className="absolute top-0 right-4 sm:right-12 z-20 pointer-events-none">
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-12 sm:h-20 bg-gradient-to-b from-[#B38B38] to-[#D4AF37]" />
          <div className="animate-bell text-lg sm:text-2xl drop-shadow" style={{ animationDelay: "1.5s" }}>
            🔔
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Artistic Lord Vishnu Motif (Smaller & Simpler) */}
        <div className="relative flex items-center justify-center mb-6 sm:mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-36 h-36 sm:w-48 sm:h-48 border border-dashed border-[#D4AF37]/40 rounded-full"
          />
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-[#FAF6EE] via-[#FCF6BA]/40 to-[#FDFBF7] border border-[#D4AF37] shadow-lg flex items-center justify-center p-3 sm:p-4">
            <svg
              className="w-full h-full text-[#B38B38]"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle cx="50" cy="50" r="38" stroke="url(#haloGrad)" strokeWidth="1.5" strokeDasharray="3 2" />
              <path d="M50 15 C35 35, 20 50, 50 85 C80 50, 65 35, 50 15 Z" fill="url(#haloGrad)" fillOpacity="0.8" />
              <circle cx="50" cy="50" r="6" fill="#D4AF37" />
              <defs>
                <linearGradient id="haloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCF6BA" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#997A15" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15] mb-1">
            Divine Benediction
          </h2>
          <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mb-3">
            ॥ ईश्वरीय आशीर्वाद ॥
          </p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6" />
        </motion.div>

        {/* Sanskrit Sloka */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-6 px-2"
        >
          <p className="text-base sm:text-2xl font-serif text-[#6A1B29] font-bold leading-relaxed">
            ॥ मङ्गलम् भगवान् विष्णुः, मङ्गलम् गरुडध्वजः ॥
          </p>
          <p className="text-base sm:text-2xl font-serif text-[#6A1B29] font-bold leading-relaxed mt-1">
            ॥ मङ्गलम् पुण्डरीकाक्षः, मङ्गलाय तनो हरिः ॥
          </p>
        </motion.div>

        {/* English & Nepali Translation Quote (Small & Compact) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="luxury-card p-5 sm:p-8 rounded-2xl relative text-left sm:text-center space-y-3"
        >
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#D4AF37] text-white flex items-center justify-center font-serif text-sm shadow">
            ॐ
          </div>
          <p className="text-xs sm:text-base font-serif italic text-[#1E1A14] leading-relaxed pt-1">
            &ldquo;Auspicious is Lord Vishnu, Auspicious is He who has the Garuda as His flag. Auspicious is He who has lotus-like eyes; to Lord Hari, our salutations for auspiciousness.&rdquo;
          </p>
          <div className="border-t border-[#D4AF37]/20 pt-3">
            <p className="text-xs sm:text-sm font-serif font-semibold text-[#6A1B29]">
              नेपाली भावार्थ:
            </p>
            <p className="text-xs sm:text-sm font-serif text-[#5C5549] mt-0.5">
              भगवान विष्णु कल्याणकारी हुनुहुन्छ, गरुडध्वज भगवान कल्याणकारी हुनुहुन्छ, कमल नयन भएका भगवान हरि हामी सबैको कल्याण गरून्।
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
