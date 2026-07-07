"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden paper-texture"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15]">
            The Beloved Couple
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14] mt-1">
            Two Souls, One Divine Destiny
          </h2>
          <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mt-1">
            ॥ वर र वधू ॥
          </p>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-3" />
        </motion.div>

        {/* Couple Grid / Entrance Animation - Compact & Simple without Son of / Daughter of */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center justify-center">
          {/* Groom Card: ABHISHEK */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 luxury-card rounded-2xl p-6 sm:p-8 text-center relative group overflow-hidden"
          >
            {/* Elegant Ring Avatar */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full border border-dashed border-[#D4AF37] p-2 flex items-center justify-center relative mb-4 bg-[#FAF6EE]">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#BF953F]/20 via-[#FCF6BA]/30 to-[#D4AF37]/20 flex items-center justify-center border border-[#D4AF37]/40">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#997A15]">
                  A
                </span>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1A14] tracking-wider">
              ABHISHEK
            </h3>
            <p className="text-base sm:text-lg font-serif font-bold text-[#6A1B29] mt-1">
              अभिषेक
            </p>
            <div className="mt-3 pt-3 border-t border-[#D4AF37]/20">
              <span className="text-xs font-serif text-[#997A15] uppercase tracking-widest font-medium">
                Groom • वर
              </span>
            </div>
          </motion.div>

          {/* Center Emblem: Weds / सँग */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 flex flex-col items-center justify-center py-2"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
              <div className="absolute inset-0 border border-[#D4AF37] rounded-full animate-spin-slow opacity-60" />
              <div className="relative z-10 text-center px-2 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 shadow-sm">
                <span className="block text-xs font-serif font-bold text-[#6A1B29] uppercase">weds</span>
                <span className="block text-xs font-serif font-bold text-[#997A15]">सँग</span>
              </div>
            </div>
          </motion.div>

          {/* Bride Card: MANISHA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 luxury-card rounded-2xl p-6 sm:p-8 text-center relative group overflow-hidden"
          >
            {/* Elegant Ring Avatar */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full border border-dashed border-[#D4AF37] p-2 flex items-center justify-center relative mb-4 bg-[#FAF6EE]">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#D4AF37]/20 via-[#FCF6BA]/30 to-[#BF953F]/20 flex items-center justify-center border border-[#D4AF37]/40">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#997A15]">
                  M
                </span>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1A14] tracking-wider">
              MANISHA
            </h3>
            <p className="text-base sm:text-lg font-serif font-bold text-[#6A1B29] mt-1">
              मनीषा
            </p>
            <div className="mt-3 pt-3 border-t border-[#D4AF37]/20">
              <span className="text-xs font-serif text-[#997A15] uppercase tracking-widest font-medium">
                Bride • वधू
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
