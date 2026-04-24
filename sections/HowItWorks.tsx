"use client";

import { MessageCircle, Palette, Rocket } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import StepCard from "@/components/StepCard";

const steps = [
  {
    icon: MessageCircle,
    title: "Share Your Vision",
    description: "Tell us about your business and goals",
  },
  {
    icon: Palette,
    title: "We Design & Organize",
    description: "We create your brand identity and templates",
  },
  {
    icon: Rocket,
    title: "You Launch Confidently",
    description: "Everything delivered, ready to use",
  },
];

export default function HowItWorks() {
  return (
    <section id="services" className="bg-white py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-xs font-semibold text-warm-gray tracking-[0.1em] uppercase mb-4">
            Simple Process
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-charcoal">
            How It Works
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              icon={step.icon}
              title={step.title}
              description={step.description}
              step={index + 1}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
