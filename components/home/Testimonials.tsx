"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" fill="#FFB703" />
    </svg>
  );
}

function TestimonialCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  return (
    <div className="flex-shrink-0 w-72 bg-white rounded-2xl p-6 shadow-lg shadow-orange-100/60 border border-orange-50 mx-3">
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: t.rating }).map((_, i) => <StarIcon key={i} />)}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FFB703] flex items-center justify-center text-white font-bold text-sm shadow-md">
          {t.avatar}
        </div>
        <div>
          <div className="font-semibold text-[#111827] text-sm">{t.name}</div>
          <div className="text-gray-400 text-xs">{t.city}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-20 overflow-hidden" style={{ background: "#FBF6EC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Reviews"
          title="What People "
          highlight="Are Saying"
          subtitle="Don't just take our word for it. Hear from happy customers across India."
        />
      </div>

      <div className="relative overflow-hidden mt-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, #FBF6EC, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(270deg, #FBF6EC, transparent)" }} />

        <div className="flex" style={{ width: "max-content" }}>
          <div className="flex animate-marquee">
            {doubled.map((t, i) => <TestimonialCard key={`a-${i}`} t={t} />)}
          </div>
          <div className="flex animate-marquee" aria-hidden="true">
            {doubled.map((t, i) => <TestimonialCard key={`b-${i}`} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
