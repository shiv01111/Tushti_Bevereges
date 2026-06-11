"use client";

import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import SectionHeading from "@/components/shared/SectionHeading";

const timeline = [
  { year: "The Vision", title: "A Dream Begins", desc: "Two friends from Rajkot dream of creating a beverage that's affordable yet premium — something Gujarat would be proud of.", icon: "💡", side: "left" },
  { year: "The Brand", title: "Tushti Is Born", desc: "After months of research, taste-testing, and branding work, Tushti Beverages is officially launched with 7 unique flavours.", icon: "🚀", side: "right" },
  { year: "The Product", title: "Real Fruit Formula", desc: "We perfect our unique recipe — real fruit flavours combined with Nata De Coco, offered at ₹10 and ₹20 price points.", icon: "🍑", side: "left" },
  { year: "The Mission", title: "Refreshing India", desc: "With a vision to expand across Gujarat and then pan-India, Tushti aims to become one of India's most loved beverage brands.", icon: "🇮🇳", side: "right" },
];

export default function AboutTimeline() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Journey"
          title="The Tushti "
          highlight="Story"
          subtitle="From a small idea in Rajkot to a brand that refreshes India."
        />

        <div className="relative">
          {/* Centre line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-secondary/30 to-transparent hidden md:block" />

          <div className="flex flex-col gap-12">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                variants={item.side === "left" ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className={`flex flex-col md:flex-row items-center gap-6 ${item.side === "right" ? "md:flex-row-reverse" : ""}`}
              >
                <div className={`flex-1 ${item.side === "right" ? "md:text-right" : ""}`}>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>

                {/* Centre dot */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl shadow-xl shadow-orange-200 flex-shrink-0 z-10">
                  {item.icon}
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
