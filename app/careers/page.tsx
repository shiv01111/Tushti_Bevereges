"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/shared/SectionHeading";

const openings = [
  { role: "Sales Executive", location: "Rajkot, Gujarat", type: "Full-time", dept: "Sales" },
  { role: "Area Sales Manager", location: "Ahmedabad, Gujarat", type: "Full-time", dept: "Sales" },
  { role: "Digital Marketing Executive", location: "Remote / Rajkot", type: "Full-time", dept: "Marketing" },
  { role: "Distribution Coordinator", location: "Rajkot, Gujarat", type: "Full-time", dept: "Operations" },
  { role: "Quality Control Technician", location: "Rajkot, Gujarat", type: "Full-time", dept: "Quality" },
];

const perks = [
  { icon: "💰", label: "Competitive Salary" },
  { icon: "📈", label: "Fast Growth" },
  { icon: "🏖️", label: "Paid Leave" },
  { icon: "🎯", label: "Performance Bonus" },
  { icon: "🍹", label: "Free Tushti Supply" },
  { icon: "🤝", label: "Friendly Culture" },
];

export default function CareersPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-gray-900 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,200,83,0.1)_0%,_transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-5">Careers</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Build India's Next <span className="gradient-text">Beverage Brand</span>
          </h1>
          <p className="text-white/60 text-lg">Join a passionate team crafting happiness one bottle at a time.</p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Life at Tushti" title="Why Join " highlight="Our Team" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {perks.map((p) => (
              <motion.div
                key={p.label}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center text-center p-5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-orange-200 hover:bg-orange-50/50 transition-all duration-200"
              >
                <div className="text-3xl mb-2">{p.icon}</div>
                <span className="text-sm font-medium text-dark">{p.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Openings */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Open Roles" title="Current " highlight="Openings" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {openings.map((job) => (
              <motion.div
                key={job.role}
                variants={fadeInUp}
                whileHover={{ x: 4 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-100 transition-all duration-200"
              >
                <div>
                  <h3 className="font-bold text-dark text-lg">{job.role}</h3>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    <span className="text-xs text-gray-400">{job.location}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="px-2 py-0.5 rounded-full bg-orange-50 text-primary text-xs font-medium">{job.dept}</span>
                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-accent text-xs font-medium">{job.type}</span>
                  </div>
                </div>
                <a
                  href="mailto:careers@tushti.in"
                  className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg hover:shadow-orange-200 transition-shadow"
                >
                  Apply Now
                </a>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 p-6 rounded-2xl bg-dark text-center">
            <p className="text-white/60 text-sm mb-3">Don't see a role that fits? Send us your resume anyway.</p>
            <a href="mailto:careers@tushti.in" className="text-primary font-semibold hover:underline">
              careers@tushti.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
