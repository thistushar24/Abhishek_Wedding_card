"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Calendar, Share2, Check, ExternalLink, X } from "lucide-react";
import confetti from "canvas-confetti";

export default function InteractiveMapModal() {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Girija+Janakpur-2+Dhanusha+Nepal";

  const handleSaveDate = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Auspicious Wedding//Abhishek weds Manisha//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
SUMMARY:Abhishek & Manisha's Auspicious Wedding Ceremony
DTSTART:20260712T061500Z
DTEND:20260712T180000Z
LOCATION:Girija, Janakpur-2, Dhanusha, Nepal
DESCRIPTION:We cordially request your gracious presence at the auspicious wedding ceremony of Abhishek and Manisha on Sunday, 12th July 2026 (Asar 28, 2083 BS) at Girija, Janakpur-2, Dhanusha.
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "Abhishek-weds-Manisha-Wedding.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#D4AF37", "#FCF6BA", "#B38B38", "#ffffff"],
    });
  };

  const handleShare = async () => {
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#D4AF37", "#FCF6BA", "#BF953F", "#FAF6EE"],
    });

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Abhishek weds Manisha | Auspicious Wedding Invitation",
          text: "We cordially request your gracious presence at the wedding ceremony of Abhishek and Manisha on Sunday, 12th July 2026 at Girija, Janakpur-2, Dhanusha.",
          url: window.location.href,
        });
        return;
      } catch {}
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {}
  };

  return (
    <section id="venue" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden paper-texture">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 sm:mb-12"
        >
          <span className="text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-[#997A15]">
            Join Us in Person
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14] mt-1">
            Venue &amp; Location
          </h2>
          <p className="text-sm sm:text-base font-serif font-bold text-[#6A1B29] mt-1">
            ॥ शुभ विवाह स्थल र नक्सा ॥
          </p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-3" />
        </motion.div>

        {/* Small, Clean Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="luxury-card rounded-2xl p-5 sm:p-8 max-w-2xl mx-auto relative overflow-hidden shadow-lg border border-[#D4AF37]/40"
        >
          {/* Interactive Pulse Marker Avatar */}
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
            <span className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D4AF37]/20 animate-ping" />
            <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#BF953F] to-[#FCF6BA] text-white flex items-center justify-center shadow">
              <MapPin className="w-6 h-6 animate-bounce" />
            </div>
          </div>

          <span className="inline-block px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/30 text-xs font-serif tracking-widest uppercase text-[#997A15] mb-2 font-semibold">
            Sacred Venue • विवाह स्थल
          </span>
          <h3 className="text-xl sm:text-3xl font-serif font-bold text-[#1E1A14]">
            Girija, Janakpur-2
          </h3>
          <p className="text-sm sm:text-lg font-serif font-bold text-[#6A1B29] mt-0.5">
            गिरिजा, जनकपुर-२, धनुषा
          </p>
          <p className="text-xs sm:text-sm font-serif text-[#5C5549] max-w-md mx-auto mb-6 mt-1">
            Dhanusha District, Madhesh Province, Nepal • (धनुषा जिल्ला, मधेश प्रदेश, नेपाल)
          </p>

          {/* Action Buttons Group */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4 w-full">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button px-5 py-3 rounded-full flex items-center justify-center gap-2 text-xs font-serif font-bold tracking-widest uppercase text-[#1E1A14] w-full sm:w-auto min-h-[44px]"
            >
              <Navigation className="w-4 h-4 text-[#D4AF37]" />
              <span>Google Maps • नक्सा</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>

            <button
              onClick={() => setIsMapOpen(true)}
              className="glass-button px-5 py-3 rounded-full flex items-center justify-center gap-2 text-xs font-serif font-bold tracking-widest uppercase text-[#1E1A14] bg-[#FAF6EE] w-full sm:w-auto min-h-[44px]"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Location Card • विवरण</span>
            </button>
          </div>
        </motion.div>

        {/* Global Action Bar: Save Date & Share Invitation */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md sm:max-w-none mx-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveDate}
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#BF953F] via-[#D4AF37] to-[#AA771C] text-white font-serif font-bold text-xs tracking-widest uppercase shadow flex items-center justify-center gap-2 border border-[#FCF6BA] w-full sm:w-auto min-h-[48px]"
          >
            <Calendar className="w-4 h-4 text-[#FCF6BA]" />
            <span>Save Date • मिति सुरक्षित गर्नुहोस्</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleShare}
            className="px-6 py-3.5 rounded-full bg-[#FAF6EE] border border-[#D4AF37] text-[#1E1A14] font-serif font-bold text-xs tracking-widest uppercase shadow hover:bg-[#FDFBF7] flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#D4AF37]" />
                <span>Share Card • निमन्त्रणा सेयर</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Interactive Map Modal */}
      <AnimatePresence>
        {isMapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-md"
            onClick={() => setIsMapOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-card max-w-md w-full rounded-2xl p-5 relative bg-[#FDFBF7] text-center border border-[#D4AF37]"
            >
              <button
                onClick={() => setIsMapOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-[#FAF6EE] text-[#5C5549] hover:text-[#1E1A14]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#FAF6EE] flex items-center justify-center text-[#D4AF37]">
                <MapPin className="w-6 h-6 animate-pulse" />
              </div>

              <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1E1A14]">
                Girija, Janakpur-2, Dhanusha
              </h3>
              <p className="text-xs font-serif font-bold text-[#6A1B29] mb-3">
                गिरिजा, जनकपुर-२, धनुषा (नेपाल)
              </p>

              <div className="relative w-full h-40 rounded-xl bg-[#FAF6EE] border border-[#D4AF37]/30 overflow-hidden flex flex-col items-center justify-center p-4 mb-4 shadow-inner">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-white flex items-center justify-center shadow relative z-10">
                  <Navigation className="w-5 h-5 animate-spin-slow" />
                </div>
                <div className="mt-3 px-3 py-1 rounded-lg bg-white/95 border border-[#D4AF37]/40 shadow-sm">
                  <p className="text-xs font-serif font-bold text-[#1E1A14]">Girija Mandir Area</p>
                  <p className="text-[10px] text-[#5C5549]">Janakpur-2, Dhanusha, Nepal</p>
                </div>
              </div>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#BF953F] via-[#D4AF37] to-[#AA771C] text-white font-serif font-bold text-xs tracking-widest uppercase shadow flex items-center justify-center gap-2 min-h-[44px]"
              >
                <span>Open in Google Maps • नक्सा खोल्नुहोस्</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
