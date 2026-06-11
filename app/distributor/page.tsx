"use client";

import { motion } from "framer-motion";
import { DISTRIBUTOR_BENEFITS } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/shared/SectionHeading";
import DistributorForm from "@/components/forms/DistributorForm";

export default function DistributorPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-gray-900 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,107,0,0.15)_0%,_transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            B2B Partnership
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Grow With <span className="gradient-text">Tushti</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Join India's fastest growing fruit beverage brand. Exceptional margins,
            strong demand, and full marketing support — built for your success.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Why Partner With Us"
            title="Distributor "
            highlight="Benefits"
            subtitle="Everything you need to build a successful business with Tushti."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {DISTRIBUTOR_BENEFITS.map((b) => (
              <motion.div
                key={b.title}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-2xl flex-shrink-0">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-bold text-dark mb-1">{b.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl shadow-orange-100 border border-orange-50 p-8 sm:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-dark mb-2">Apply Now</h2>
                <p className="text-gray-500">Fill in your details and we'll reach out within 24 hours.</p>
              </div>
              <DistributorForm type="distributor" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
