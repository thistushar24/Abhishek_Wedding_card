"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const targetDate = new Date("2026-07-12T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", nepali: "दिन", value: timeLeft.days, max: 365 },
    { label: "Hours", nepali: "घण्टा", value: timeLeft.hours, max: 24 },
    { label: "Minutes", nepali: "मिनेट", value: timeLeft.minutes, max: 60 },
    { label: "Seconds", nepali: "सेकेन्ड", value: timeLeft.seconds, max: 60 },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden paper-texture border-y border-[#D4AF37]/30">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 sm:mb-12"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15]">
            Awaiting the Auspicious Day
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14] mt-1">
            Countdown to Union
          </h2>
          <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mt-1">
            ॥ शुभ विवाहको प्रतीक्षा ॥
          </p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-3" />
        </motion.div>

        {/* Circular Progress Rings Grid (Smaller & Simpler) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {units.map((unit, index) => {
            const percentage = Math.min(100, Math.max(0, (unit.value / unit.max) * 100));
            const strokeDashoffset = 220 - (220 * percentage) / 100;

            return (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col items-center justify-center luxury-card p-3 sm:p-5 rounded-2xl"
              >
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="rgba(212, 175, 55, 0.15)"
                      strokeWidth="3.5"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="#D4AF37"
                      strokeWidth="3.5"
                      strokeDasharray="220"
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000 ease-out shadow-sm"
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14]">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-center">
                  <span className="block text-xs sm:text-sm font-serif font-bold uppercase text-[#997A15]">
                    {unit.label}
                  </span>
                  <span className="block text-[11px] font-bold text-[#6A1B29] mt-0.5">
                    ({unit.nepali})
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 sm:mt-12 inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-5 py-2.5 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-center shadow-sm"
        >
          <span className="text-xs sm:text-sm font-serif text-[#1E1A14] font-semibold">
            July 12, 2026 • Janakpur, Dhanusha
          </span>
          <span className="hidden sm:inline text-[#D4AF37]">•</span>
          <span className="text-xs sm:text-sm font-serif font-bold text-[#6A1B29]">
            २०८३ आषाढ २८ गते • जनकपुर-२, धनुषा
          </span>
        </motion.div>
      </div>
    </section>
  );
}
