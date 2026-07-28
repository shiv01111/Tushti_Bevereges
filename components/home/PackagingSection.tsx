"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PACK_SIZES } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function PackagingSection() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(145deg, #111827 0%, #1F2937 50%, #111827 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,107,0,0.1) 0%, transparent 65%)" }} />
      <div className="absolute top-10 left-10 text-5xl opacity-15 animate-float hidden md:block" aria-hidden="true">🍾</div>
      <div className="absolute bottom-10 right-10 text-4xl opacity-15 animate-float-delayed hidden md:block" aria-hidden="true">✨</div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Pack Sizes"
          title="Choose Your "
          highlight="Perfect Pack"
          subtitle="Two sizes, one amazing taste. Happiness at every price point."
          light
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PACK_SIZES.map((pack, i) => (
            <motion.div
              key={pack.price}
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.25 } }}
              className="relative rounded-3xl p-8 overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(12px)",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,107,0,0.4)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,107,0,0.08)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
            >
              {/* Badge */}
              <span
                className="inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-6"
                style={{ background: i === 0 ? "linear-gradient(135deg, #FF6B00, #FFB703)" : "linear-gradient(135deg, #00C853, #00E676)" }}
              >
                {pack.badge}
              </span>

              {/* Bottle */}
              <div className="flex justify-center mb-6">
                <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: 240, background: "#FBF6EC", boxShadow: "0 16px 40px rgba(0,0,0,0.35)" }}>
                  <Image
                    src={i === 0 ? "/products/pineapple-studio.jpg" : "/products/guava-studio.jpg"}
                    alt={i === 0 ? "Tushti Pineapple Juice 125ml" : "Tushti Guava Juice 250ml"}
                    fill
                    quality={88}
                    sizes="(max-width:768px) 90vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Price */}
              <div className="text-center">
                <div
                  className="text-6xl font-black mb-1"
                  style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                >
                  {pack.price}
                </div>
                <div className="text-sm font-medium mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{pack.volume}</div>
                <div className="text-white font-bold text-xl mb-1">{pack.label}</div>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{pack.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
