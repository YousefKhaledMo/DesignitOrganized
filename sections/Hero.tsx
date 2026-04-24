"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen bg-cream pt-[120px] pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Text Content */}
          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-warm-gray text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase"
            >
              Branding & Templates for Small Businesses
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-charcoal leading-[1.15]"
            >
              Your brand, beautifully organized
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-warm-gray text-lg sm:text-xl leading-relaxed max-w-xl"
            >
              Professional branding and templates that help small businesses look
              put-together and feel confident — without the overwhelm.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollToSection("#contact")}
                className="bg-sage text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-sage-dark transition-all hover:shadow-lg flex items-center justify-center gap-2 group"
              >
                Start Your Project
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button
                onClick={() => scrollToSection("#work")}
                className="border-2 border-terracotta text-terracotta px-8 py-4 rounded-lg font-semibold text-base hover:bg-terracotta hover:text-white transition-all flex items-center justify-center"
              >
                See Our Work
              </button>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Abstract brand mockup composition */}
              <div className="absolute inset-0 bg-gradient-to-br from-sage/10 to-terracotta/10 rounded-3xl" />
              <div className="absolute top-8 left-8 right-8 bottom-8 bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4">
                <div className="h-3 w-24 bg-sage/20 rounded-full" />
                <div className="h-3 w-32 bg-terracotta/20 rounded-full" />
                <div className="h-3 w-20 bg-sage/20 rounded-full" />
                <div className="flex-1 bg-cream rounded-xl mt-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-sage/20 rounded-full mx-auto mb-3" />
                    <div className="h-2 w-20 bg-charcoal/10 rounded-full mx-auto" />
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-terracotta/20 rounded-2xl backdrop-blur-sm"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-sage/20 rounded-2xl backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
