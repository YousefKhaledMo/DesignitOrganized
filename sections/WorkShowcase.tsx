"use client";

import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Sweet Bloom Bakery",
    category: "Bakery Branding",
    image: "https://placehold.co/800x600/E8D5C4/666?text=Bakery+Branding",
  },
  {
    title: "Willow & Oak",
    category: "Wellness Branding",
    image: "https://placehold.co/800x600/D4C4B0/666?text=Wellness+Branding",
  },
  {
    title: "Urban Crafts Co.",
    category: "Retail Templates",
    image: "https://placehold.co/800x600/C9B8A4/666?text=Retail+Templates",
  },
  {
    title: "Green Leaf Café",
    category: "Restaurant Branding",
    image: "https://placehold.co/800x600/B8A890/666?text=Restaurant+Branding",
  },
  {
    title: "Studio Maven",
    category: "Creative Templates",
    image: "https://placehold.co/800x600/A89880/666?text=Creative+Templates",
  },
  {
    title: "Harbor & Home",
    category: "Lifestyle Branding",
    image: "https://placehold.co/800x600/9A8870/666?text=Lifestyle+Branding",
  },
];

export default function WorkShowcase() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="work" className="bg-cream py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-xs font-semibold text-warm-gray tracking-[0.1em] uppercase mb-4">
            Recent Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-charcoal">
            Projects We Love
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              category={project.category}
              image={project.image}
              delay={index * 0.1}
            />
          ))}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 text-sage font-semibold hover:underline group"
          >
            Have a project in mind? Let&apos;s talk.
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
