"use client";

import React from "react";
import { motion } from "framer-motion";

const familyMembers = [
  { name: "Bhogendra Sharma", nepali: "भोगेन्द्र शर्मा", relation: "Father of the Groom (वरका पिता)" },
  { name: "Anita Devi", nepali: "अनिता देवी", relation: "Mother of the Groom (वरकी माता)" },
  { name: "Anish Sharma", nepali: "अनिश शर्मा", relation: "Brother (दाजु / भाइ)" },
  { name: "Kirshan Thakur", nepali: "किर्शन ठाकुर", relation: "Beloved Family (परिवार)" },
  { name: "Aradhya Thakur", nepali: "आराध्या ठाकुर", relation: "Beloved Family (परिवार)" },
  { name: "Agastya Thakur", nepali: "अगस्त्य ठाकुर", relation: "Beloved Family (परिवार)" },
];

export default function FamilySection() {
  return (
    <section
      id="family"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#FAF6EE] to-[#FDFBF7]"
    >
      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15] block mb-2">
            With Warmest Regards
          </span>
          <h2 className="text-xl sm:text-3xl font-serif italic font-normal text-[#1E1A14]">
            &ldquo;We Cordially Request Your Gracious Presence&rdquo;
          </h2>
          <p className="text-base sm:text-xl font-serif font-bold text-[#6A1B29] mt-2">
            ॥ यहाँहरूको गरिमामय उपस्थितिको लागि हार्दिक निमन्त्रणा गर्दछौं ॥
          </p>
          <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/30 text-xs sm:text-sm font-serif tracking-widest uppercase text-[#6A1B29] font-bold shadow-sm">
            Awaiting Your Presence • दर्शनाभिलाषी / स्वागत आतुर:
          </span>
        </motion.div>

        {/* Short, Compact Family Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
          {familyMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="luxury-card p-3 sm:p-5 rounded-xl text-center border border-[#D4AF37]/30 hover:border-[#D4AF37]"
            >
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#1E1A14] leading-tight">
                {member.name}
              </h3>
              <p className="text-xs sm:text-sm font-serif font-bold text-[#6A1B29] mt-0.5">
                {member.nepali}
              </p>
              <p className="text-[10px] sm:text-xs font-serif text-[#997A15] mt-1">
                {member.relation}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 text-xs sm:text-sm font-serif italic text-[#5C5549] px-2"
        >
          <p>Your presence and blessings will make our celebration complete and auspicious.</p>
          <p className="text-xs font-semibold text-[#997A15] mt-1 not-italic">
            तपाईंको उपस्थिति र आशीर्वादले हाम्रो विवाह समारोहलाई पूर्ण र कल्याणकारी बनाउनेछ।
          </p>
        </motion.div>
      </div>
    </section>
  );
}
