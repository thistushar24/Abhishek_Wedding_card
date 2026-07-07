"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 600);  // Lotus blooms
    const t2 = setTimeout(() => setStep(2), 1400); // Om symbol & Mandala particles
    const t3 = setTimeout(() => setStep(3), 2200); // Sudarshan Chakra rotates & Title fades in
    const t4 = setTimeout(() => {
      setStep(4);
      setTimeout(onComplete, 600); // Transition out to homepage
    }, 3500); // Slightly shorter & simpler duration (3.5s)

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {step < 4 && (
        <motion.div
          initial={{ backgroundColor: "#0a0a0a" }}
          animate={{ backgroundColor: step >= 1 ? "#FDFBF7" : "#0a0a0a" }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
        >
          {/* Ambient light glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 0.4 : 0 }}
            transition={{ duration: 1 }}
            className="absolute w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-[#FCF6BA]/25 blur-[60px] pointer-events-none"
          />

          <div className="relative flex flex-col items-center justify-center min-h-[260px] w-full max-w-xs sm:max-w-md">
            {/* Sudarshan Chakra (Rotates in Step 3) - Made smaller and simpler */}
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={
                step >= 3
                  ? { scale: 1, opacity: 0.2, rotate: 360 }
                  : { scale: 0, opacity: 0 }
              }
              transition={{
                scale: { duration: 0.8, ease: "easeOut" },
                opacity: { duration: 0.8 },
                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              }}
              className="absolute w-44 h-44 sm:w-56 sm:h-56 border border-dashed border-[#D4AF37] rounded-full flex items-center justify-center pointer-events-none"
            >
              <div className="w-32 h-32 sm:w-44 sm:h-44 border border-[#BF953F]/30 rounded-full flex items-center justify-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 border border-dotted border-[#AA771C]/40 rounded-full" />
              </div>
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
                  style={{ transform: `rotate(${i * 45}deg)` }}
                />
              ))}
            </motion.div>

            {/* Glowing Golden Lotus (Step 1) - Made smaller & cleaner */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0, y: 15 }}
              animate={
                step >= 1
                  ? { scale: step >= 2 ? 1.05 : 1, opacity: 1, y: 0 }
                  : { scale: 0.4, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              <svg
                className="w-16 h-16 sm:w-20 sm:h-20 text-[#D4AF37] drop-shadow-[0_0_12px_rgba(212,175,55,0.5)]"
                viewBox="0 0 100 100"
                fill="none"
              >
                <path
                  d="M50 10 C30 40, 10 60, 50 90 C90 60, 70 40, 50 10 Z"
                  fill="url(#goldGrad)"
                  fillOpacity="0.8"
                />
                <path
                  d="M50 90 C25 70, 5 50, 20 25 C30 45, 40 60, 50 90 Z"
                  fill="url(#goldGrad)"
                  fillOpacity="0.6"
                />
                <path
                  d="M50 90 C10 80, 0 60, 10 40 C25 60, 35 70, 50 90 Z"
                  fill="url(#goldGrad)"
                  fillOpacity="0.4"
                />
                <path
                  d="M50 90 C75 70, 95 50, 80 25 C70 45, 60 60, 50 90 Z"
                  fill="url(#goldGrad)"
                  fillOpacity="0.6"
                />
                <path
                  d="M50 90 C90 80, 100 60, 90 40 C75 60, 65 70, 50 90 Z"
                  fill="url(#goldGrad)"
                  fillOpacity="0.4"
                />
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCF6BA" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#AA771C" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Sacred Om Symbol (Step 2) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={step >= 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute z-20 -top-2 flex items-center justify-center"
            >
              <span className="text-2xl sm:text-3xl font-serif text-[#BF953F] drop-shadow-[0_0_10px_#FCF6BA] select-none">
                ॐ
              </span>
            </motion.div>

            {/* Website Title: Auspicious Wedding + Nepali Text (Step 3) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={step >= 3 ? { opacity: 1, y: 18 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-5 text-center z-20 w-full px-2"
            >
              <h1 className="text-base sm:text-xl font-serif font-bold text-[#1E1A14] uppercase tracking-[0.15em] sm:tracking-[0.25em]">
                Auspicious Wedding
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={step >= 3 ? { opacity: 0.9 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base font-serif font-semibold text-[#6A1B29] mt-1"
              >
                ॥ शुभ विवाह ॥
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={step >= 3 ? { opacity: 0.7 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-1 text-[11px] sm:text-xs font-serif italic text-[#997A15] tracking-wide"
              >
                Auspicious is Lord Vishnu...
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
