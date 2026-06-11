"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface Props {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({ badge, title, highlight, subtitle, center = true, light = false }: Props) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={`mb-10 ${center ? "text-center" : ""}`}
    >
      {badge && (
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
          style={{
            background: light
              ? "rgba(255,107,0,0.2)"
              : "rgba(255,107,0,0.08)",
            border: "1px solid rgba(255,107,0,0.25)",
            color: "#FF6B00",
          }}
        >
          {badge}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
        style={{ color: light ? "#fff" : "#111827" }}
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="gradient-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl leading-relaxed ${center ? "mx-auto" : ""}`}
          style={{ color: light ? "rgba(255,255,255,0.65)" : "#6B7280" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
