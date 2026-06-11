"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FLAVOURS } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

const gradientMap: Record<string, string> = {
  litchi:     "linear-gradient(145deg, #FF69B4, #FF1493)",
  strawberry: "linear-gradient(145deg, #FF5555, #CC0000)",
  blueberry:  "linear-gradient(145deg, #8B5CF6, #4C1D95)",
  mango:      "linear-gradient(145deg, #F59E0B, #D97706)",
  pineapple:  "linear-gradient(145deg, #EAB308, #16A34A)",
  guava:      "linear-gradient(145deg, #84CC16, #15803D)",
  grapes:     "linear-gradient(145deg, #A855F7, #4338CA)",
};

export default function FlavourExperience() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Flavour Universe"
          title="Explore the "
          highlight="Flavour Experience"
          subtitle="Every flavour is a unique journey. Which one will you take today?"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {FLAVOURS.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: gradientMap[f.id] || "linear-gradient(145deg, #FF6B00, #FFB703)",
                aspectRatio: "1",
                boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
              }}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />

              {/* Pattern */}
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />

              <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
                <div className="text-5xl sm:text-6xl mb-3 group-hover:scale-125 group-hover:-translate-y-2 transition-transform duration-300 drop-shadow-lg">
                  {f.emoji}
                </div>
                <h3 className="text-white font-black text-base sm:text-lg" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
                  {f.name}
                </h3>
                <div className="flex flex-wrap gap-1 justify-center mt-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                  {f.tasteProfile.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-white text-[10px] font-semibold"
                      style={{ background: "rgba(255,255,255,0.25)" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/flavours"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 6px 24px rgba(255,107,0,0.3)" }}
          >
            View All Flavours →
          </Link>
        </div>
      </div>
    </section>
  );
}
