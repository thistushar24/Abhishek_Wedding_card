"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import FloatingParticles from "@/components/FloatingParticles";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LordVishnuBlessing from "@/components/LordVishnuBlessing";
import CoupleSection from "@/components/CoupleSection";
import WeddingDetails from "@/components/WeddingDetails";
import CountdownTimer from "@/components/CountdownTimer";
import FamilySection from "@/components/FamilySection";
import InteractiveMapModal from "@/components/InteractiveMapModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <SmoothScroll>
      {/* Loading Screen Animation */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Main Content - Simplified, compact, and clean */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="relative min-h-screen bg-[var(--bg-ivory)] selection:bg-[#D4AF37] selection:text-white"
      >
        {/* Subtle, simple floating particles */}
        <FloatingParticles />

        {/* Floating Navbar */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Lord Vishnu Blessing Section */}
        <LordVishnuBlessing />

        {/* Couple Section */}
        <CoupleSection />

        {/* Sacred Ceremony & Reception Details */}
        <WeddingDetails />

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* Family Invitation Section */}
        <FamilySection />

        {/* Interactive Map & Action Buttons */}
        <InteractiveMapModal />

        {/* Footer */}
        <Footer />
      </motion.main>
    </SmoothScroll>
  );
}
