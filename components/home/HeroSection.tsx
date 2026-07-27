"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import FloatingBubbles from "@/components/shared/FloatingBubbles";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const floatingFruits = [
  { emoji: "🥭", top: "18%",  left: "7%",   delay: "0s",   size: "text-5xl", anim: "animate-float" },
  { emoji: "🍓", top: "22%",  right: "9%",  delay: "1.2s", size: "text-4xl", anim: "animate-float-delayed" },
  { emoji: "🍍", bottom: "28%", left: "5%", delay: "2.4s", size: "text-4xl", anim: "animate-float-slow" },
  { emoji: "🫐", top: "58%",  right: "7%",  delay: "0.6s", size: "text-3xl", anim: "animate-float" },
  { emoji: "🍈", bottom: "22%", right: "14%", delay: "1.8s", size: "text-5xl", anim: "animate-float-delayed" },
  { emoji: "🔮", top: "42%",  left: "3%",   delay: "3s",   size: "text-3xl", anim: "animate-float-slow" },
];

const heroShots = [
  { src: "/products/pineapple-studio.jpg", name: "Pineapple Juice", color: "#E8C20B" },
  { src: "/products/mango-studio.jpg", name: "Mango Juice", color: "#FBB034" },
  { src: "/products/strawberry-studio.jpg", name: "Strawberry Juice", color: "#FF4D5E" },
  { src: "/products/guava-studio.jpg", name: "Guava Juice", color: "#F2849E" },
  { src: "/products/blueberry-studio.jpg", name: "Blueberry Juice", color: "#7C5CD6" },
  { src: "/products/jamun-studio.jpg", name: "Jamun Juice", color: "#5B2C6F" },
  { src: "/products/litchi-studio.jpg", name: "Litchi Juice", color: "#F06FA8" },
];

function BottleShowcase() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroShots.length), 3200);
    return () => clearInterval(t);
  }, []);

  const active = heroShots[idx];

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full max-w-[600px] animate-float-slow">
        {/* Glow keyed to current flavour */}
        <div
          className="absolute -inset-6 rounded-[40px] blur-3xl transition-colors duration-700"
          style={{ background: `radial-gradient(circle, ${active.color}55, transparent 70%)` }}
        />

        {/* Image frame */}
        <div
          className="relative rounded-[28px] overflow-hidden"
          style={{ aspectRatio: "2816 / 1536", boxShadow: "0 40px 80px rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <AnimatePresence mode="popLayout">
            <motion.div
              key={active.src}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={active.src}
                alt={`Tushti ${active.name} — real product bottle`}
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 95vw, 600px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 40%)" }} />
        </div>

        {/* Caption badge */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-white text-sm font-bold whitespace-nowrap"
            style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 8px 28px rgba(255,107,0,0.45)" }}
          >
            {active.name}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-8">
        {heroShots.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setIdx(i)}
            aria-label={`Show ${s.name}`}
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: i === idx ? 22 : 8,
              background: i === idx ? active.color : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(145deg, #0f0700 0%, #1a0c02 35%, #111827 70%, #0d1520 100%)" }}
    >
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full opacity-20 blur-[140px]"
          style={{ background: "radial-gradient(circle, #FF6B00, transparent 70%)" }} />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #FFB703, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]"
          style={{ background: "radial-gradient(circle, #00C853, transparent 70%)" }} />
      </div>

      <FloatingBubbles count={22} />

      {/* Floating fruits */}
      {floatingFruits.map((f, i) => (
        <div
          key={i}
          className={`absolute ${f.anim} select-none pointer-events-none ${f.size} hidden md:block`}
          style={{
            top: f.top, left: (f as any).left, right: (f as any).right, bottom: (f as any).bottom,
            animationDelay: f.delay,
            filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.4))",
          }}
          aria-hidden="true"
        >
          {f.emoji}
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-20">

        {/* Left text */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          <motion.div variants={fadeInUp} className="mb-5">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#FFB703" }} />
              Premium Fruit Beverage — Made in Gujarat
            </span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-5">
            Taste{" "}
            <span className="gradient-text">Happiness</span>
            <br />
            In Every Sip
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg sm:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Premium Fruit Juice with Nata De Coco. Real fruit, real taste — available in
            <strong className="text-white"> 7 amazing flavours</strong> from just{" "}
            <strong className="text-white">₹10.</strong>
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="/flavours"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold text-base transition-all duration-300 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 8px 32px rgba(255,107,0,0.4)" }}
            >
              Explore Flavours
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
            <Link
              href="/distributor"
              className="glass inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold text-base hover:bg-white/15 transition-all duration-300"
            >
              Become Distributor
            </Link>
          </motion.div>

          {/* Trust chips */}
          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-2.5 justify-center lg:justify-start">
            {["7 Flavours", "Real Fruit", "Nata De Coco", "₹10 onwards", "Made in Gujarat"].map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.65)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00C853" }} />
                {b}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Bottle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-1 flex items-center justify-center relative"
        >
          <div className="relative w-full flex items-center justify-center">
            <BottleShowcase />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}
