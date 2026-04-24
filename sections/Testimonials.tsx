"use client";

import AnimatedSection from "@/components/AnimatedSection";
import TestimonialCard from "@/components/TestimonialCard";

const testimonials = [
  {
    quote:
      "DesignitOrganized completely transformed how our bakery looks. The branding is warm, professional, and exactly what we needed. Our customers constantly compliment it!",
    name: "Sarah Mitchell",
    business: "Sweet Bloom Bakery",
    initials: "SM",
  },
  {
    quote:
      "I was overwhelmed by the idea of branding my business, but they made it so simple. The templates are beautiful and easy to use. Best investment I've made.",
    name: "James Chen",
    business: "Urban Crafts Co.",
    initials: "JC",
  },
  {
    quote:
      "Working with DesignitOrganized felt like having a creative partner who truly understood my vision. The process was smooth, organized, and the results exceeded my expectations.",
    name: "Maria Rodriguez",
    business: "Green Leaf Café",
    initials: "MR",
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-xs font-semibold text-warm-gray tracking-[0.1em] uppercase mb-4">
            What Clients Say
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-charcoal">
            Kind Words
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              quote={testimonial.quote}
              name={testimonial.name}
              business={testimonial.business}
              initials={testimonial.initials}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
