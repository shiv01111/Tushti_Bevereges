"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FLAVOURS } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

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
              style={{ aspectRatio: "1", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", background: "#FBF6EC" }}
            >
              {/* Real product photo */}
              <Image
                src={(f as any).photo}
                alt={`Tushti ${f.name} Juice`}
                fill
                quality={85}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Gradient scrim for legible label */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.65) 100%)" }} />

              <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                <h3 className="text-white font-black text-base sm:text-lg" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
                  {f.name}
                </h3>
                <div className="flex flex-wrap gap-1 justify-center mt-2 max-h-0 overflow-hidden group-hover:max-h-12 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {f.tasteProfile.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-white text-[10px] font-semibold"
                      style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(4px)" }}>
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
