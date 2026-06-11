"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { WHY_TUSHTI } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

export default function WhyTushti() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top right, rgba(255,183,3,0.06) 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Why Tushti is "
          highlight="Different"
          subtitle="We believe everyone deserves premium refreshment. Here's what sets us apart."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {WHY_TUSHTI.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl p-7 bg-white overflow-hidden cursor-default transition-all duration-300"
              style={{ border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(255,107,0,0.12)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,107,0,0.15)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.06)"; }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg mb-5 transition-transform duration-300 group-hover:scale-110`}
                style={{ background: `linear-gradient(135deg, var(--from), var(--to))` }}
              >
                <span
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{
                    background: item.color.includes("green") ? "linear-gradient(135deg, #4ade80, #10b981)"
                      : item.color.includes("orange") ? "linear-gradient(135deg, #fb923c, #f87171)"
                      : item.color.includes("blue") ? "linear-gradient(135deg, #60a5fa, #06b6d4)"
                      : "linear-gradient(135deg, #facc15, #f59e0b)",
                  }}
                >
                  {item.icon}
                </span>
              </div>

              <h3 className="font-bold text-[#111827] text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, #FF6B00, #FFB703)" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
