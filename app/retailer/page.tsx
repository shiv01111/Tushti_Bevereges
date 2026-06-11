"use client";

import { motion } from "framer-motion";
import { RETAILER_BENEFITS } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/shared/SectionHeading";
import DistributorForm from "@/components/forms/DistributorForm";

export default function RetailerPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-gray-900 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,200,83,0.12)_0%,_transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
            Retailer Program
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Stock Tushti. <span className="gradient-text-green">Sell More.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Give your customers a premium fruit drink they'll love — and earn better margins
            than most national brands.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Retailer Benefits"
            title="Why Retailers "
            highlight="Love Tushti"
            subtitle="High demand, great margins, and strong support. A product your customers will keep coming back for."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {RETAILER_BENEFITS.map((b) => (
              <motion.div
                key={b.title}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
                className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-green-50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/15 to-emerald-400/15 flex items-center justify-center text-2xl mx-auto mb-4">
                  {b.icon}
                </div>
                <h3 className="font-bold text-dark mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl shadow-green-50 border border-green-50 p-8 sm:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-dark mb-2">Become a Retailer</h2>
                <p className="text-gray-500">Register your store and we'll reach out with a stocking plan.</p>
              </div>
              <DistributorForm type="retailer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
