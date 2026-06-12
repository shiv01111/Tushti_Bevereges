"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FLAVOURS } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function FlavoursPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-gray-900 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.12)_0%,_transparent_70%)] pointer-events-none" />
        {/* Floating emojis */}
        {FLAVOURS.slice(0, 5).map((f, i) => (
          <div
            key={f.id}
            className="absolute text-4xl opacity-20 animate-float hidden md:block select-none"
            style={{ top: `${15 + i * 12}%`, left: i % 2 === 0 ? `${5 + i * 3}%` : undefined, right: i % 2 === 1 ? `${5 + i * 3}%` : undefined, animationDelay: `${i * 0.8}s` }}
            aria-hidden="true"
          >
            {f.emoji}
          </div>
        ))}
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            Flavour Universe
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            7 Flavours. <span className="gradient-text">Infinite Happiness.</span>
          </h1>
          <p className="text-white/60 text-lg">
            Each flavour is a unique experience — crafted with real fruit essence and Nata De Coco.
          </p>
        </div>
      </section>

      {/* Flavour Panels */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {FLAVOURS.map((f, i) => (
              <motion.div
                key={f.id}
                variants={fadeInUp}
                className={`group flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 min-h-[280px]`}
              >
                {/* Product photo panel */}
                <div className="relative flex-1 min-h-[260px] overflow-hidden" style={{ background: "#FBF6EC" }}>
                  <Image
                    src={(f as any).photo}
                    alt={`Tushti ${f.name} Juice bottle`}
                    fill
                    quality={88}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
                  <h2 className="absolute bottom-6 left-6 text-white font-bold text-4xl" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.4)" }}>{f.name}</h2>
                </div>

                {/* Info panel */}
                <div className="flex-1 bg-white flex flex-col justify-center p-10">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {f.tasteProfile.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ background: `${f.hex}15`, color: f.hex }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-500 text-lg leading-relaxed mb-6">{f.description}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-dark">₹10</span>
                      <span className="text-gray-400 text-sm">160ml Pack</span>
                    </div>
                    <div className="w-px h-10 bg-gray-200" />
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-dark">₹20</span>
                      <span className="text-gray-400 text-sm">250ml Pack</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
