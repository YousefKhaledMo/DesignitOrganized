"use client";

import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  name: string;
  business: string;
  initials: string;
  delay?: number;
}

export default function TestimonialCard({
  quote,
  name,
  business,
  initials,
  delay = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="bg-white rounded-2xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-sage/10 flex items-center justify-center">
          <span className="font-serif text-lg font-semibold text-sage">
            {initials}
          </span>
        </div>
        <div>
          <h4 className="font-semibold text-charcoal">{name}</h4>
          <p className="text-sm text-warm-gray">{business}</p>
        </div>
      </div>
      <p className="text-charcoal/80 italic leading-relaxed">&ldquo;{quote}&rdquo;</p>
    </motion.div>
  );
}
