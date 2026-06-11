"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  { icon: "🏭", title: "Manufacturing", desc: "State-of-the-art production facility with hygienic automated lines in Rajkot, Gujarat.", color: "from-blue-400 to-cyan-500" },
  { icon: "🔬", title: "Quality Control", desc: "Every batch undergoes rigorous quality checks to ensure consistent taste and safety.", color: "from-green-400 to-emerald-500" },
  { icon: "📦", title: "Packaging", desc: "Premium tamper-proof packaging that preserves freshness and showcases our brand.", color: "from-orange-400 to-amber-500" },
  { icon: "🚚", title: "Distribution", desc: "Fast and reliable supply chain covering Rajkot and expanding across Gujarat.", color: "from-purple-400 to-violet-500" },
];

export default function AboutFactory() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How We Work"
          title="From Farm to "
          highlight="Your Hands"
          subtitle="Our end-to-end process ensures every bottle of Tushti is crafted with care."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-orange-50 transition-all duration-300 border border-gray-100"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg mb-5`}>
                {step.icon}
              </div>
              <div className="absolute top-4 right-4 text-4xl font-black text-gray-100 leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
