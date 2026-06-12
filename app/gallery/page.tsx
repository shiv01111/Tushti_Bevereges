"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FLAVOURS } from "@/lib/data";

const realPhotos = [
  { id: "rp-1", src: "/products/pineapple-studio.jpg", title: "Pineapple Juice" },
  { id: "rp-2", src: "/products/mango-studio.jpg", title: "Mango Juice" },
  { id: "rp-3", src: "/products/guava-studio.jpg", title: "Guava Juice" },
  { id: "rp-4", src: "/products/grape-studio.jpg", title: "Grape Juice" },
  { id: "rp-5", src: "/products/litchi-studio.jpg", title: "Litchi Juice" },
  { id: "rp-6", src: "/products/strawberry-studio.jpg", title: "Strawberry Juice" },
  { id: "rp-7", src: "/products/blueberry-studio.jpg", title: "Blueberry Juice" },
  { id: "rp-8", src: "/products/duo-studio.jpg", title: "Tushti Range" },
];
import SectionHeading from "@/components/shared/SectionHeading";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const tabs = ["Products", "Flavours", "Events", "Retail"];

// Gallery items generated from flavour data.
// NOTE: the "Products" tab intentionally has no emoji placeholder cards —
// it shows the real product photos (realPhotos) only.
const galleryItems = [
  ...FLAVOURS.map((f) => ({
    id: `f-${f.id}`,
    tab: "Flavours",
    title: `${f.name} Juice`,
    emoji: f.emoji,
    gradient: f.gradient,
    photo: (f as any).photo as string | undefined,
    desc: `Taste profile: ${f.tasteProfile.join(", ")}`,
  })),
  ...["Launch Event", "Retailer Meet", "Distributor Summit", "Product Tasting"].map((t, i) => ({
    id: `e-${i}`,
    tab: "Events",
    title: t,
    emoji: ["🎉", "🤝", "📊", "🎯"][i],
    gradient: ["from-blue-400 to-cyan-500", "from-purple-400 to-violet-500", "from-green-400 to-emerald-500", "from-orange-400 to-amber-500"][i],
    desc: `Tushti ${t} — building connections across Gujarat.`,
  })),
  ...["General Store", "Supermarket", "Kirana Shop", "Modern Trade"].map((t, i) => ({
    id: `r-${i}`,
    tab: "Retail",
    title: t,
    emoji: ["🏪", "🛒", "🏬", "🛍️"][i],
    gradient: ["from-red-400 to-rose-500", "from-yellow-400 to-amber-500", "from-teal-400 to-cyan-500", "from-indigo-400 to-blue-500"][i],
    desc: `Tushti available at ${t} near you.`,
  })),
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("Products");
  const [lightbox, setLightbox] = useState<typeof galleryItems[0] | null>(null);

  const filtered = galleryItems.filter((g) => g.tab === activeTab);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-dark to-gray-900 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,183,3,0.1)_0%,_transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 text-secondary text-xs font-semibold uppercase tracking-wider mb-5">
            Media Gallery
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Tushti in <span className="gradient-text">Action</span>
          </h1>
          <p className="text-white/60">Products, events, retail showcases and more.</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-orange-200"
                    : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {/* Real product photos appear first on the Products tab */}
              {activeTab === "Products" && realPhotos.map((rp, i) => (
                <motion.div
                  key={rp.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-[#FBF6EC]"
                >
                  <Image src={rp.src} alt={`Tushti ${rp.title}`} fill sizes="(max-width:768px) 50vw, 300px" className="object-cover group-hover:scale-105 transition-transform duration-500" style={{ objectPosition: "center 35%" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-white font-semibold text-sm drop-shadow">{rp.title}</span>
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold text-white" style={{ background: "rgba(0,200,83,0.9)" }}>REAL</span>
                </motion.div>
              ))}
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  onClick={() => setLightbox(item)}
                  className={`group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${item.gradient}`}
                >
                  {(item as any).photo ? (
                    <>
                      <Image src={(item as any).photo} alt={`Tushti ${item.title}`} fill quality={85} sizes="(max-width:768px) 50vw, 300px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.6) 100%)" }} />
                      <span className="absolute bottom-3 left-3 text-white font-semibold text-sm drop-shadow">{item.title}</span>
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                        <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-300">{item.emoji}</div>
                        <span className="text-white font-semibold text-sm drop-shadow">{item.title}</span>
                      </div>
                    </>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-md rounded-3xl overflow-hidden bg-gradient-to-br ${lightbox.gradient} p-1`}
            >
              <div className="bg-white rounded-[calc(1.5rem-4px)] overflow-hidden text-center">
                {(lightbox as any).photo ? (
                  <div className="relative w-full" style={{ aspectRatio: "2816 / 1536", background: "#FBF6EC" }}>
                    <Image src={(lightbox as any).photo} alt={`Tushti ${lightbox.title}`} fill quality={90} sizes="450px" className="object-cover" />
                  </div>
                ) : (
                  <div className="text-8xl pt-8">{lightbox.emoji}</div>
                )}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark mb-2">{lightbox.title}</h3>
                  <p className="text-gray-500">{lightbox.desc}</p>
                </div>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg"
              >
                <X className="w-4 h-4 text-dark" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
