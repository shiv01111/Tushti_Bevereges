"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FLAVOURS } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

const gradientMap: Record<string, { from: string; to: string }> = {
  litchi:      { from: "#FF69B4", to: "#FF1493" },
  strawberry:  { from: "#FF4444", to: "#CC0000" },
  blueberry:   { from: "#7C3AED", to: "#4C1D95" },
  mango:       { from: "#F59E0B", to: "#D97706" },
  pineapple:   { from: "#EAB308", to: "#16A34A" },
  guava:       { from: "#84CC16", to: "#15803D" },
  jamun:       { from: "#5B2C6F", to: "#3B1847" },
};

export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
  };

  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "#FBF6EC" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(201,162,39,0.07) 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            badge="Our Range"
            title="7 Amazing "
            highlight="Flavours"
            subtitle="Pick your favourite or try them all!"
            center={false}
          />
          <div className="hidden sm:flex gap-2 pb-2">
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 rounded-full bg-white flex items-center justify-center transition-all hover:scale-105"
              style={{ border: "1px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 rounded-full text-white flex items-center justify-center transition-all hover:scale-105 hover:shadow-xl"
              style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 4px 16px rgba(255,107,0,0.3)" }}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {FLAVOURS.map((f, i) => {
            const { from, to } = gradientMap[f.id] || { from: "#FF6B00", to: "#FFB703" };
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative flex-shrink-0 w-64 rounded-2xl overflow-hidden cursor-pointer"
                style={{ scrollSnapAlign: "start", background: `linear-gradient(145deg, ${from}, ${to})`, boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

                <div className="relative p-6 pt-8 pb-6 flex flex-col min-h-[290px]">
                  {(f as any).photo ? (
                    <div className="relative w-full h-28 mb-4 rounded-xl overflow-hidden group-hover:scale-[1.03] transition-transform duration-300"
                      style={{ boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}>
                      <Image src={(f as any).photo} alt={`Tushti ${f.name} Juice`} fill quality={85} sizes="260px" className="object-cover" />
                    </div>
                  ) : (
                    <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 drop-shadow-lg">
                      {f.emoji}
                    </div>
                  )}
                  <h3 className="text-white font-black text-2xl mb-1">{f.name}</h3>
                  <p className="text-white/75 text-sm mb-4 leading-relaxed">{f.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {f.tasteProfile.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-full text-white text-xs font-medium"
                        style={{ background: "rgba(255,255,255,0.2)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-2">
                    <span className="px-3 py-1 rounded-full text-white text-xs font-bold"
                      style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                      125ml · ₹10
                    </span>
                    <span className="px-3 py-1 rounded-full text-white text-xs font-bold"
                      style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                      250ml · ₹20
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <p className="sm:hidden text-center text-gray-400 text-xs mt-3">← Swipe to explore →</p>
      </div>
    </section>
  );
}
