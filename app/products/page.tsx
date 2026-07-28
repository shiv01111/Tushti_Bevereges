"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FLAVOURS } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import SquareBottle from "@/components/shared/SquareBottle";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// Build the filter list from the categories actually present in the data
const filters = ["All", ...Array.from(new Set(FLAVOURS.map((f) => (f as any).category)))];

export default function ProductsPage() {
  const [active, setActive] = useState("All");
  const visibleFlavours = FLAVOURS.filter(
    (f) => active === "All" || (f as any).category === active
  );

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.12)_0%,_transparent_70%)] pointer-events-none" />
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            Our Products
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Every Flavour, <span className="gradient-text">Every Mood</span>
          </h1>
          <p className="text-white/60 text-lg">
            7 premium fruit juice variants, each crafted to perfection with Nata De Coco.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  f === active
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-orange-200"
                    : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-primary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {visibleFlavours.map((f) => (
              <motion.div
                key={f.id}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-50 overflow-hidden transition-all duration-300"
              >
                {/* Card header */}
                <div
                  className="relative h-52 flex items-center justify-center overflow-hidden"
                  style={{ background: (f as any).photo ? "#FBF6EC" : `linear-gradient(145deg, ${f.color}, ${f.dark})` }}
                >
                  {(f as any).photo ? (
                    <Image
                      src={(f as any).photo}
                      alt={`Tushti ${f.name} Juice bottle`}
                      fill
                      quality={88}
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 360px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      style={{ objectPosition: "center center" }}
                    />
                  ) : (
                    <div className="group-hover:scale-110 transition-transform duration-500">
                      <SquareBottle color={f.color} colorDark={f.dark} flavour={f.name} emoji={f.emoji} volume="250ml" width={90} />
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 flex gap-1.5 z-10">
                    {f.tasteProfile.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-white text-[10px] font-medium" style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-dark text-xl mb-1">{f.name} <span className="text-gray-400 font-medium text-base">Juice</span></h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{f.description}</p>

                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-orange-50 text-primary text-xs font-semibold">125ml • ₹10</span>
                    <span className="px-3 py-1 rounded-full bg-orange-50 text-primary text-xs font-semibold">250ml • ₹20</span>
                  </div>

                  <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg hover:shadow-orange-200 transition-shadow">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
