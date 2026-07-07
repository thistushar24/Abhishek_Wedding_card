"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Couple", href: "#couple", icon: "❤" },
  { name: "Blessing", href: "#blessing", icon: "ॐ" },
  { name: "Events", href: "#ceremony", icon: "❀" },
  { name: "Venue", href: "#venue", icon: "📍" },
  { name: "Family", href: "#family", icon: "🙏" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState("Couple");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true); // Scrolling down
      } else {
        setHidden(false); // Scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: hidden ? (window.innerWidth < 640 ? 100 : -100) : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 sm:bottom-auto sm:top-6 left-2 right-2 sm:left-0 sm:right-0 z-40 flex justify-center pointer-events-none"
    >
      <nav className="pointer-events-auto bg-[#FDFBF7]/90 backdrop-blur-xl border border-[#D4AF37]/50 rounded-full px-3 sm:px-6 py-2 sm:py-3 shadow-[0_10px_35px_rgba(30,26,20,0.15),0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-around sm:justify-center gap-1 sm:gap-6 w-full max-w-sm sm:max-w-none">
        <div className="hidden md:flex items-center gap-2 mr-2 font-serif text-sm font-bold tracking-widest text-[#997A15]">
          <span>A</span>
          <span className="text-[#D4AF37] animate-pulse">❤</span>
          <span>M</span>
        </div>

        <div className="flex items-center justify-between w-full sm:w-auto sm:gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveTab(link.name)}
              className="relative px-2.5 sm:px-3 py-1.5 flex flex-col sm:flex-row items-center gap-1 text-[10px] sm:text-sm font-serif tracking-tight sm:tracking-widest text-[#5C5549] hover:text-[#1E1A14] transition-colors duration-300 uppercase rounded-full"
            >
              <span className="sm:hidden text-xs text-[#D4AF37] leading-none">{link.icon}</span>
              <span className="relative z-10 font-medium">{link.name}</span>
              {activeTab === link.name && (
                <motion.div
                  layoutId="activeNavUnderline"
                  className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
