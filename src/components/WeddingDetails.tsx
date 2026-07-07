"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";

export default function WeddingDetails() {
  return (
    <section
      id="ceremony"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#FAF6EE] to-[#FDFBF7]"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15]">
            Sacred Events
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14] mt-1 uppercase">
            Auspicious Celebrations
          </h2>
          <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mt-1">
            ॥ शुभ कार्यक्रमहरू (माङ्गलिक समारोह) ॥
          </p>
          <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Cards Grid (Compact & Simple) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: Wedding Ceremony */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="luxury-card rounded-2xl p-5 sm:p-8 relative group overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/30 text-xs font-serif text-[#997A15] uppercase mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Main Ceremony</span>
              </div>

              <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#1E1A14]">
                Wedding Ceremony
              </h3>
              <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mb-6">
                ॥ शुभ विवाह (लगन) ॥
              </p>

              <div className="space-y-4 font-serif text-sm">
                {/* Nepali Date */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      Nepali Date (विक्रम संवत्)
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      Sunday, Asar 28, 2083 BS
                    </p>
                    <p className="text-xs font-bold text-[#6A1B29] mt-0.5">
                      २०८३ आषाढ २८ गते आइतबार
                    </p>
                  </div>
                </div>

                {/* English Date */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      English Date
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      12th July 2026, Sunday
                    </p>
                  </div>
                </div>

                {/* Venue */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      Venue Location
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      Girija, Janakpur-2, Dhanusha
                    </p>
                    <p className="text-xs font-bold text-[#6A1B29] mt-0.5">
                      गिरिजा, जनकपुर-२, धनुषा (नेपाल)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex justify-between items-center text-xs font-serif text-[#997A15] uppercase">
              <span>Auspicious Muhurat</span>
              <span className="font-bold text-[#6A1B29]">शुभ मुहुर्त</span>
            </div>
          </motion.div>

          {/* Card 2: Wedding Feast / Reception */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="luxury-card rounded-2xl p-5 sm:p-8 relative group overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/30 text-xs font-serif text-[#997A15] uppercase mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Celebration</span>
              </div>

              <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#1E1A14]">
                Feast / Reception
              </h3>
              <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mb-6">
                ॥ प्रीतिभोज (भोज) ॥
              </p>

              <div className="space-y-4 font-serif text-sm">
                {/* Timing */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      Feast Timing (समय)
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      From 4:00 PM onwards
                    </p>
                    <p className="text-xs font-bold text-[#6A1B29] mt-0.5">
                      साँझ ४:०० बजे देखि
                    </p>
                  </div>
                </div>

                {/* Date Reference */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      Date of Feast
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      12th July 2026, Sunday
                    </p>
                    <p className="text-xs font-bold text-[#6A1B29] mt-0.5">
                      २०८३ आषाढ २८ गते आइतबार
                    </p>
                  </div>
                </div>

                {/* Venue */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-[#D4AF37]/20 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase text-[#997A15] block font-semibold">
                      Reception Venue
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#1E1A14]">
                      Girija, Janakpur-2, Dhanusha
                    </p>
                    <p className="text-xs font-bold text-[#6A1B29] mt-0.5">
                      गिरिजा, जनकपुर-२, धनुषा (नेपाल)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex justify-between items-center text-xs font-serif text-[#997A15] uppercase">
              <span>Grand Hospitality</span>
              <span className="font-bold text-[#6A1B29]">स्वागतम</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
