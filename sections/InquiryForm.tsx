"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { inquirySchema, InquiryFormData } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";

export default function InquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
  });

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="bg-cream py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-xs font-semibold text-warm-gray tracking-[0.1em] uppercase mb-4">
            Let&apos;s Create Something Great
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-charcoal mb-4">
            Tell me about your project
          </h2>
          <p className="text-warm-gray text-lg">
            Fill this out and I&apos;ll get back to you within 24 hours.
          </p>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-12 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-center"
            >
              <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-sage" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                Thanks!
              </h3>
              <p className="text-warm-gray">
                I&apos;ll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-charcoal font-medium text-sm">
                      Name <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="name"
                      placeholder="Your name"
                      {...register("name")}
                      className={`w-full px-4 py-3 border rounded-lg text-charcoal placeholder-placeholder-gray focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors ${
                        errors.name ? "border-red-400" : "border-cream-border"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-charcoal font-medium text-sm">
                      Email <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      {...register("email")}
                      className={`w-full px-4 py-3 border rounded-lg text-charcoal placeholder-placeholder-gray focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors ${
                        errors.email ? "border-red-400" : "border-cream-border"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="businessName" className="block text-charcoal font-medium text-sm">
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    placeholder="Your business name"
                    {...register("businessName")}
                    className="w-full px-4 py-3 border border-cream-border rounded-lg text-charcoal placeholder-placeholder-gray focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-charcoal font-medium text-sm">
                    What do you need help with? <span className="text-terracotta">*</span>
                  </label>
                  <select
                    {...register("serviceNeeded")}
                    className={`w-full px-4 py-3 border rounded-lg text-charcoal bg-white focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors ${
                      errors.serviceNeeded ? "border-red-400" : "border-cream-border"
                    }`}
                  >
                    <option value="">Select a service</option>
                    <option value="Branding">Branding</option>
                    <option value="Templates">Templates</option>
                    <option value="Both">Both</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                  {errors.serviceNeeded && (
                    <p className="text-red-500 text-sm">
                      {errors.serviceNeeded.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="projectDetails" className="block text-charcoal font-medium text-sm">
                    Tell me a bit about your project{" "}
                    <span className="text-terracotta">*</span>
                  </label>
                  <textarea
                    id="projectDetails"
                    placeholder="Tell me about your vision, goals, and anything else you'd like to share..."
                    rows={5}
                    {...register("projectDetails")}
                    className={`w-full px-4 py-3 border rounded-lg text-charcoal placeholder-placeholder-gray focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors resize-none ${
                      errors.projectDetails ? "border-red-400" : "border-cream-border"
                    }`}
                  />
                  {errors.projectDetails && (
                    <p className="text-red-500 text-sm">
                      {errors.projectDetails.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-charcoal font-medium text-sm">Budget Range</label>
                  <select
                    {...register("budgetRange")}
                    className="w-full px-4 py-3 border border-cream-border rounded-lg text-charcoal bg-white focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-colors"
                  >
                    <option value="">Select a budget range</option>
                    <option value="Under $500">Under $500</option>
                    <option value="$500-$1,500">$500-$1,500</option>
                    <option value="$1,500-$3,000">$1,500-$3,000</option>
                    <option value="$3,000+">$3,000+</option>
                    <option value="Not sure">Not sure</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sage hover:bg-sage-dark text-white font-semibold py-4 rounded-lg transition-all hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send My Inquiry"
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
