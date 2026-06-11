"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-dark via-gray-900 to-[#1a0800] pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.15)_0%,_transparent_70%)] pointer-events-none" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-3xl mx-auto px-4 py-20"
      >
        <motion.span
          variants={fadeInUp}
          className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5"
        >
          Our Story
        </motion.span>
        <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Born in Gujarat,{" "}
          <span className="gradient-text">Built for India</span>
        </motion.h1>
        <motion.p variants={fadeInUp} className="text-lg text-white/60 leading-relaxed">
          Tushti was created with a vision to deliver refreshing fruit beverages that combine
          great taste, affordability, and quality — for every Indian, every day.
        </motion.p>
      </motion.div>
    </section>
  );
}
