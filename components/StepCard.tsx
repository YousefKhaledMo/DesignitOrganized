"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step: number;
  delay?: number;
}

export default function StepCard({
  icon: Icon,
  title,
  description,
  step,
  delay = 0,
}: StepCardProps) {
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
      className="bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-12 h-12 bg-sage/10 rounded-lg flex items-center justify-center mb-6">
        <Icon className="w-6 h-6 text-sage" />
      </div>
      <div className="text-xs font-semibold text-terracotta tracking-wider uppercase mb-3">
        Step {step}
      </div>
      <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
        {title}
      </h3>
      <p className="text-warm-gray leading-relaxed">{description}</p>
    </motion.div>
  );
}
