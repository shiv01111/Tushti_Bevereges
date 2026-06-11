"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import ContactForm from "@/components/forms/ContactForm";

export default function ContactPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-dark to-gray-900 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.12)_0%,_transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            We'd Love to <span className="gradient-text">Hear From You</span>
          </h1>
          <p className="text-white/60">Customer queries, partnership enquiries, feedback — we're here for all of it.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Left: Info */}
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-dark mb-6">Contact Information</h2>

              <div className="space-y-5 mb-8">
                {[
                  { icon: MapPin, label: "Address", value: "Somnath 2, Street No.7, Raiya Road,\nRajkot, Gujarat 360007", color: "text-primary" },
                  { icon: Phone, label: "Customer Care", value: "+91 6356396104", href: "tel:+916356396104", color: "text-primary" },
                  { icon: Mail, label: "Email", value: "hello@tushti.in", href: "mailto:hello@tushti.in", color: "text-primary" },
                ].map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-dark font-medium hover:text-primary transition-colors">{value}</a>
                      ) : (
                        <p className="text-dark font-medium whitespace-pre-line">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href="https://wa.me/916356396104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
                <a
                  href="tel:+916356396104"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg hover:shadow-orange-200 hover:scale-105 transition-all duration-200"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>

              {/* Map embed */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.6!2d70.7836!3d22.2735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE2JzI0LjYiTiA3MMKwNDcnMDEuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tushti Beverages location on Google Maps"
                />
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="bg-white rounded-3xl shadow-2xl shadow-orange-50 border border-orange-50 p-8">
                <h2 className="text-2xl font-bold text-dark mb-2">Send a Message</h2>
                <p className="text-gray-500 text-sm mb-6">We'll get back to you within 24 hours.</p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/916356396104"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
