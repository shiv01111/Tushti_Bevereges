"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import FloatingBubbles from "@/components/shared/FloatingBubbles";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const floatingFruits = [
  { emoji: "🥭", top: "18%",  left: "7%",   delay: "0s",   size: "text-5xl", anim: "animate-float" },
  { emoji: "🍓", top: "22%",  right: "9%",  delay: "1.2s", size: "text-4xl", anim: "animate-float-delayed" },
  { emoji: "🍍", bottom: "28%", left: "5%", delay: "2.4s", size: "text-4xl", anim: "animate-float-slow" },
  { emoji: "🫐", top: "58%",  right: "7%",  delay: "0.6s", size: "text-3xl", anim: "animate-float" },
  { emoji: "🍈", bottom: "22%", right: "14%", delay: "1.8s", size: "text-5xl", anim: "animate-float-delayed" },
  { emoji: "🍇", top: "42%",  left: "3%",   delay: "3s",   size: "text-3xl", anim: "animate-float-slow" },
];

function BottleIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative animate-float-slow w-full max-w-[520px]">
        {/* Real product photo — landscape studio shot, matched aspect for sharpness */}
        <div
          className="relative rounded-[24px] overflow-hidden"
          style={{
            aspectRatio: "2816 / 1536",
            boxShadow: "0 30px 70px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,183,3,0.3)",
            border: "3px solid rgba(255,183,3,0.4)",
          }}
        >
          <Image
            src="/products/pineapple-studio.jpg"
            alt="Tushti Pineapple Juice — real product bottle"
            width={1600}
            height={873}
            priority
            quality={95}
            sizes="(max-width: 1024px) 95vw, 560px"
            className="object-cover w-full h-full"
          />
          {/* glass shine */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 38%)" }} />
        </div>
        {/* caption badge */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-white text-xs font-bold whitespace-nowrap"
          style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 8px 24px rgba(255,107,0,0.4)" }}>
          Real Fruit Juice · 7 Flavours
        </div>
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
          <div className="relative w-full max-w-[520px] flex items-center justify-center">
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-full blur-3xl animate-pulse-slow"
              style={{ background: "radial-gradient(circle, rgba(255,107,0,0.25), rgba(255,183,3,0.15), transparent 70%)" }}
            />

            <BottleIllustration />

            {/* Floating flavour pills */}
            {[
              { label: "Mango", pos: { top: "-6%", left: "2%" }, delay: "0.5s" },
              { label: "Litchi", pos: { top: "10%", right: "-4%" }, delay: "1.5s" },
              { label: "Grapes", pos: { bottom: "6%", left: "-3%" }, delay: "2.5s" },
            ].map((b) => (
              <div
                key={b.label}
                className="absolute glass rounded-full px-3.5 py-1.5 text-white text-xs font-bold shadow-xl animate-float-delayed"
                style={{ ...b.pos, animationDelay: b.delay, border: "1px solid rgba(255,183,3,0.4)" }}
              >
                {b.label}
              </div>
            ))}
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
