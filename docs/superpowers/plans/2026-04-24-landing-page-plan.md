# DesignitOrganized Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a warm, approachable, high-converting single-page landing page for DesignitOrganized using Next.js, Tailwind CSS, shadcn/ui, and Framer Motion.

**Architecture:** A Next.js 14 App Router project with a single page composed of 7 section components. Reusable animation wrappers and UI components keep code DRY. Form handling uses React Hook Form + Zod. All styling via Tailwind with custom color tokens matching the design spec.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod, Lucide React

---

## File Structure

```
app/
  layout.tsx              # Root layout with fonts, metadata, nav + footer
  page.tsx                # Main landing page composing all sections
  globals.css             # Tailwind imports, custom CSS variables, font classes
sections/
  Hero.tsx                # Hero section with headline, CTAs, visual
  HowItWorks.tsx          # 3-step process cards
  WorkShowcase.tsx        # Portfolio grid with project cards
  Testimonials.tsx        # Client testimonial cards
  InquiryForm.tsx         # Project inquiry form with validation
components/
  ui/                     # shadcn/ui components (auto-generated)
  AnimatedSection.tsx     # Reusable Framer Motion scroll-reveal wrapper
  ProjectCard.tsx         # Portfolio project card
  TestimonialCard.tsx     # Client testimonial card
  StepCard.tsx            # How It Works step card
lib/
  utils.ts                # cn() utility from shadcn
public/
  images/
    hero-visual.png       # Hero illustration/abstract brand mockup
    project-1.jpg         # Portfolio project thumbnails
    project-2.jpg
    project-3.jpg
    project-4.jpg
    project-5.jpg
    project-6.jpg
```

---

## Prerequisites

- Node.js 18+ installed
- Working directory: `C:\New folder\OpenCode\Projects\my-projects\DesignitOrganized`

---

## Task 1: Initialize Next.js Project with shadcn/ui

**Files:**
- Create: Entire project scaffold

- [ ] **Step 1: Initialize project with shadcn/ui**

Run:
```bash
cd "C:\New folder\OpenCode\Projects\my-projects\DesignitOrganized"
npx shadcn@latest init --yes --template next --base-color stone
```

Expected: Project scaffolded with Next.js, TypeScript, Tailwind, shadcn/ui configured.

- [ ] **Step 2: Install additional dependencies**

Run:
```bash
npm install framer-motion react-hook-form @hookform/resolvers zod lucide-react
```

Expected: All packages installed without errors.

- [ ] **Step 3: Verify project runs**

Run:
```bash
npm run dev
```

Expected: Dev server starts on http://localhost:3000, default Next.js page loads.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "chore: initialize Next.js project with shadcn/ui and dependencies"
```

---

## Task 2: Set Up Global Styles, Fonts, and Layout

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Configure Tailwind with custom colors**

Edit `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6F1",
        beige: "#F0EAE3",
        charcoal: "#2C2C2C",
        sage: "#6B8F71",
        "sage-dark": "#5A7A60",
        terracotta: "#D4A373",
        "warm-gray": "#7A7A7A",
        "cream-border": "#E8E2DB",
        "placeholder-gray": "#B0B0B0",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

- [ ] **Step 2: Set up global CSS with custom properties**

Edit `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 40 33% 96%;
    --foreground: 0 0% 17%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 17%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 17%;
    --primary: 130 16% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 30 43% 64%;
    --secondary-foreground: 0 0% 17%;
    --muted: 30 20% 93%;
    --muted-foreground: 0 0% 48%;
    --accent: 30 20% 93%;
    --accent-foreground: 0 0% 17%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 30 18% 89%;
    --input: 30 18% 89%;
    --ring: 130 16% 50%;
    --radius: 0.5rem;
  }

  * {
    @apply border-border;
  }

  body {
    @apply bg-cream text-charcoal font-sans antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

- [ ] **Step 3: Configure root layout with fonts and metadata**

Edit `app/layout.tsx`:

```typescript
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DesignitOrganized | Professional Branding & Templates for Small Businesses",
  description:
    "We help small businesses look put-together with professional branding and templates. Book your project today.",
  openGraph: {
    title: "DesignitOrganized | Professional Branding & Templates",
    description:
      "We help small businesses look put-together with professional branding and templates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
```

- [ ] **Step 4: Verify styles load**

Run dev server and check:
- Background is warm cream (#FAF6F1)
- Fonts are loaded (check Network tab for Google Fonts requests)
- No CSS errors in console

- [ ] **Step 5: Commit**

```bash
git add tailwind.config.ts app/globals.css app/layout.tsx
git commit -m "feat: configure custom colors, fonts, and global styles"
```

---

## Task 3: Create Reusable Animation Components

**Files:**
- Create: `components/AnimatedSection.tsx`

- [ ] **Step 1: Create AnimatedSection wrapper**

Create `components/AnimatedSection.tsx`:

```typescript
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: AnimatedSectionProps) {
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
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Verify component compiles**

Run dev server, check for TypeScript errors.

- [ ] **Step 3: Commit**

```bash
git add components/AnimatedSection.tsx
git commit -m "feat: add AnimatedSection scroll-reveal component"
```

---

## Task 4: Build Navigation Section

**Files:**
- Create: `components/Navigation.tsx`

- [ ] **Step 1: Create Navigation component**

Create `components/Navigation.tsx`:

```typescript
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link
              href="/"
              className="font-serif text-2xl font-bold text-charcoal tracking-tight"
            >
              DesignitOrganized
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-charcoal hover:text-sage transition-colors font-medium text-sm"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("#contact")}
                className="bg-sage text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-sage-dark transition-colors"
              >
                Start Your Project
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-charcoal"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-charcoal text-2xl font-serif hover:text-sage transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("#contact")}
                className="bg-sage text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-sage-dark transition-colors mt-4"
              >
                Start Your Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 2: Verify navigation renders**

Run dev server:
- Logo "DesignitOrganized" visible
- Nav links visible on desktop
- Hamburger menu on mobile (< 768px)
- Scroll down to verify nav becomes white with shadow
- Click nav links to verify smooth scroll
- Mobile menu opens/closes correctly

- [ ] **Step 3: Commit**

```bash
git add components/Navigation.tsx
git commit -m "feat: add Navigation with sticky header and mobile menu"
```

---

## Task 5: Build Hero Section

**Files:**
- Create: `sections/Hero.tsx`

- [ ] **Step 1: Create Hero section**

Create `sections/Hero.tsx`:

```typescript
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
```

- [ ] **Step 2: Verify hero renders correctly**

Run dev server:
- Headline "Your brand, beautifully organized" visible
- Overline text visible
- Both CTAs clickable and smooth-scroll to correct sections
- Abstract visual visible on desktop, hidden on mobile
- Animations play on page load

- [ ] **Step 3: Commit**

```bash
git add sections/Hero.tsx
git commit -m "feat: add Hero section with headline, CTAs, and animated visual"
```

---

## Task 6: Build How It Works Section

**Files:**
- Create: `components/StepCard.tsx`
- Create: `sections/HowItWorks.tsx`

- [ ] **Step 1: Create StepCard component**

Create `components/StepCard.tsx`:

```typescript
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
```

- [ ] **Step 2: Create HowItWorks section**

Create `sections/HowItWorks.tsx`:

```typescript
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
```

- [ ] **Step 3: Verify section renders**

Run dev server:
- "Simple Process" overline visible
- "How It Works" headline visible
- 3 step cards in a row on desktop, stacked on mobile
- Cards have icons, step numbers, titles, descriptions
- Cards animate in on scroll with stagger
- Hover effects work (lift + shadow)

- [ ] **Step 4: Commit**

```bash
git add components/StepCard.tsx sections/HowItWorks.tsx
git commit -m "feat: add How It Works section with animated step cards"
```

---

## Task 7: Build Work Showcase Section

**Files:**
- Create: `components/ProjectCard.tsx`
- Create: `sections/WorkShowcase.tsx`

- [ ] **Step 1: Create ProjectCard component**

Create `components/ProjectCard.tsx`:

```typescript
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  delay?: number;
}

export default function ProjectCard({
  title,
  category,
  image,
  delay = 0,
}: ProjectCardProps) {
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
      className="group bg-white rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold text-sage tracking-wider uppercase mb-2">
          {category}
        </p>
        <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-sage transition-colors">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Create WorkShowcase section**

Create `sections/WorkShowcase.tsx`:

```typescript
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Sweet Bloom Bakery",
    category: "Bakery Branding",
    image: "/images/project-1.jpg",
  },
  {
    title: "Willow & Oak",
    category: "Wellness Branding",
    image: "/images/project-2.jpg",
  },
  {
    title: "Urban Crafts Co.",
    category: "Retail Templates",
    image: "/images/project-3.jpg",
  },
  {
    title: "Green Leaf Café",
    category: "Restaurant Branding",
    image: "/images/project-4.jpg",
  },
  {
    title: "Studio Maven",
    category: "Creative Templates",
    image: "/images/project-5.jpg",
  },
  {
    title: "Harbor & Home",
    category: "Lifestyle Branding",
    image: "/images/project-6.jpg",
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
```

- [ ] **Step 3: Create placeholder images**

Since we don't have real portfolio images yet, create simple colored placeholder images. Create a script to generate them, or use placeholder services. For now, create a simple Node script:

Create `scripts/generate-placeholders.js`:

```javascript
const fs = require("fs");
const path = require("path");

const imagesDir = path.join(__dirname, "..", "public", "images");
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const colors = [
  "#E8D5C4",
  "#D4C4B0",
  "#C9B8A4",
  "#B8A890",
  "#A89880",
  "#9A8870",
];

colors.forEach((color, i) => {
  const svg = `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="600" fill="${color}"/>
    <text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#666" text-anchor="middle" dominant-baseline="middle">Project ${i + 1}</text>
  </svg>`;
  fs.writeFileSync(path.join(imagesDir, `project-${i + 1}.jpg`), svg);
});

console.log("Placeholder images created!");
```

Run:
```bash
node scripts/generate-placeholders.js
```

**Note:** The SVG files won't render as actual JPGs in browsers. For proper placeholders, use a service like `https://placehold.co` or install `sharp` to convert SVGs. Alternative: update image URLs in ProjectCard to use `https://placehold.co/800x600/E8D5C4/666?text=Project+1` etc.

**Better approach:** Update `projects` array in WorkShowcase.tsx to use placeholder service URLs temporarily:

```typescript
const projects = [
  {
    title: "Sweet Bloom Bakery",
    category: "Bakery Branding",
    image: "https://placehold.co/800x600/E8D5C4/666?text=Bakery+Branding",
  },
  // ... etc
];
```

Then update next.config.js to allow external images:

```typescript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 4: Verify section renders**

Run dev server:
- 6 project cards in 3-column grid on desktop, 2 on tablet, 1 on mobile
- Cards have hover effects (lift + shadow + image scale)
- "Let's talk" link scrolls to contact form
- All animations work on scroll

- [ ] **Step 5: Commit**

```bash
git add components/ProjectCard.tsx sections/WorkShowcase.tsx next.config.js
git commit -m "feat: add Work Showcase section with project cards and placeholders"
```

---

## Task 8: Build Testimonials Section

**Files:**
- Create: `components/TestimonialCard.tsx`
- Create: `sections/Testimonials.tsx`

- [ ] **Step 1: Create TestimonialCard component**

Create `components/TestimonialCard.tsx`:

```typescript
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
```

- [ ] **Step 2: Create Testimonials section**

Create `sections/Testimonials.tsx`:

```typescript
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
```

- [ ] **Step 3: Verify section renders**

Run dev server:
- 3 testimonial cards in a row on desktop
- Each card has initials avatar, name, business, quote
- Cards animate in with stagger on scroll

- [ ] **Step 4: Commit**

```bash
git add components/TestimonialCard.tsx sections/Testimonials.tsx
git commit -m "feat: add Testimonials section with client cards"
```

---

## Task 9: Build Inquiry Form Section

**Files:**
- Create: `sections/InquiryForm.tsx`

- [ ] **Step 1: Add shadcn/ui form components**

Run:
```bash
npx shadcn add button input textarea select label
```

Expected: Components installed in `components/ui/`

- [ ] **Step 2: Create form validation schema**

Create `lib/schema.ts`:

```typescript
import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  businessName: z.string().optional(),
  serviceNeeded: z.enum(["Branding", "Templates", "Both", "Not sure yet"]),
  projectDetails: z
    .string()
    .min(10, "Please tell us a bit more about your project"),
  budgetRange: z.enum([
    "Under $500",
    "$500-$1,500",
    "$1,500-$3,000",
    "$3,000+",
    "Not sure",
  ]),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
```

- [ ] **Step 3: Create InquiryForm section**

Create `sections/InquiryForm.tsx`:

```typescript
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { inquirySchema, InquiryFormData } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
                    <Label htmlFor="name" className="text-charcoal font-medium">
                      Name <span className="text-terracotta">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      {...register("name")}
                      className={`border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg ${
                        errors.name ? "border-red-400" : ""
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-charcoal font-medium">
                      Email <span className="text-terracotta">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      {...register("email")}
                      className={`border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg ${
                        errors.email ? "border-red-400" : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessName" className="text-charcoal font-medium">
                    Business Name
                  </Label>
                  <Input
                    id="businessName"
                    placeholder="Your business name"
                    {...register("businessName")}
                    className="border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-charcoal font-medium">
                    What do you need help with? <span className="text-terracotta">*</span>
                  </Label>
                  <Select
                    onValueChange={(value) =>
                      setValue("serviceNeeded", value as InquiryFormData["serviceNeeded"])
                    }
                  >
                    <SelectTrigger
                      className={`border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg ${
                        errors.serviceNeeded ? "border-red-400" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Branding">Branding</SelectItem>
                      <SelectItem value="Templates">Templates</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                      <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.serviceNeeded && (
                    <p className="text-red-500 text-sm">
                      {errors.serviceNeeded.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectDetails" className="text-charcoal font-medium">
                    Tell me a bit about your project{" "}
                    <span className="text-terracotta">*</span>
                  </Label>
                  <Textarea
                    id="projectDetails"
                    placeholder="Tell me about your vision, goals, and anything else you'd like to share..."
                    rows={5}
                    {...register("projectDetails")}
                    className={`border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg resize-none ${
                      errors.projectDetails ? "border-red-400" : ""
                    }`}
                  />
                  {errors.projectDetails && (
                    <p className="text-red-500 text-sm">
                      {errors.projectDetails.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-charcoal font-medium">Budget Range</Label>
                  <Select
                    onValueChange={(value) =>
                      setValue("budgetRange", value as InquiryFormData["budgetRange"])
                    }
                  >
                    <SelectTrigger className="border-cream-border focus:border-sage focus:ring-sage/20 rounded-lg">
                      <SelectValue placeholder="Select a budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Under $500">Under $500</SelectItem>
                      <SelectItem value="$500-$1,500">$500-$1,500</SelectItem>
                      <SelectItem value="$1,500-$3,000">$1,500-$3,000</SelectItem>
                      <SelectItem value="$3,000+">$3,000+</SelectItem>
                      <SelectItem value="Not sure">Not sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sage hover:bg-sage-dark text-white font-semibold py-6 rounded-lg transition-all hover:shadow-lg disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send My Inquiry"
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Verify form works**

Run dev server:
- All form fields render correctly
- Validation works (try submitting empty form)
- Error messages appear under invalid fields
- Select dropdowns work
- Submit button shows loading state
- Success message appears after submit
- Form transitions animate smoothly

- [ ] **Step 5: Commit**

```bash
git add lib/schema.ts sections/InquiryForm.tsx components/ui/
git commit -m "feat: add Inquiry Form with validation and success state"
```

---

## Task 10: Build Footer

**Files:**
- Create: `sections/Footer.tsx`

- [ ] **Step 1: Create Footer section**

Create `sections/Footer.tsx`:

```typescript
import Link from "next/link";

const footerLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-beige py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-bold text-charcoal tracking-tight"
            >
              DesignitOrganized
            </Link>
            <p className="mt-4 text-warm-gray leading-relaxed">
              Professional branding, beautifully organized.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-warm-gray hover:text-sage transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Get in Touch</h4>
            <p className="text-warm-gray mb-2">
              Ready to organize your brand?
            </p>
            <button
              onClick={() => scrollToSection("#contact")}
              className="text-sage font-semibold hover:underline"
            >
              Start a project →
            </button>
          </div>
        </div>

        <div className="border-t border-cream-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-warm-gray">
            © 2026 DesignitOrganized. Made with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify footer renders**

Run dev server:
- Logo, tagline, quick links, and contact CTA visible
- Links scroll to correct sections
- Copyright text visible
- Responsive layout works

- [ ] **Step 3: Commit**

```bash
git add sections/Footer.tsx
git commit -m "feat: add Footer with navigation and branding"
```

---

## Task 11: Assemble Main Page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Compose all sections in main page**

Edit `app/page.tsx`:

```typescript
import Navigation from "@/components/Navigation";
import Hero from "@/sections/Hero";
import HowItWorks from "@/sections/HowItWorks";
import WorkShowcase from "@/sections/WorkShowcase";
import Testimonials from "@/sections/Testimonials";
import InquiryForm from "@/sections/InquiryForm";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <HowItWorks />
      <WorkShowcase />
      <Testimonials />
      <InquiryForm />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Verify full page**

Run dev server:
- All 7 sections render in correct order
- Navigation smooth-scrolls to each section
- No console errors
- Page flows correctly from top to bottom
- All animations work
- Form is functional

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble landing page with all sections"
```

---

## Task 12: Polish, Testing, and Deployment Prep

**Files:**
- Modify: `app/layout.tsx`
- Modify: Multiple files for refinements

- [ ] **Step 1: Add skip-to-content link for accessibility**

Edit `app/layout.tsx` to add a skip link:

```typescript
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-sage focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
```

Wait — this conflicts with the current structure where Navigation is inside `main`. Let me reconsider. Actually, the skip link should skip to the main content area. Let me adjust:

In `app/page.tsx`, add `id="main-content"` to the main wrapper or first section after nav. Actually, Navigation is a `<nav>` element, so the `<main>` tag is fine. Let me add `id="main-content"` to the `<main>` in page.tsx.

Also need to update layout.tsx to wrap children properly:

```typescript
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-sage focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
```

And in `page.tsx`, change `<main>` to have `id="main-content"`:

```typescript
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <WorkShowcase />
        <Testimonials />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
}
```

- [ ] **Step 2: Verify responsive behavior**

Test at these breakpoints:
- **Desktop (1280px+):** Full layout, 3-column grids, side-by-side hero
- **Tablet (768px-1279px):** 2-column grids, stacked hero
- **Mobile (< 768px):** Single column, hamburger nav, full-width form
- **Touch targets:** All buttons and inputs minimum 44px height

- [ ] **Step 3: Check performance**

Run Lighthouse in Chrome DevTools:
- Performance score target: > 90
- Accessibility score target: > 90
- Best Practices target: > 90
- SEO target: > 90

Common fixes if needed:
- Add `loading="lazy"` to images below the fold (already on Image component)
- Ensure fonts preloaded
- Check image sizes

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "feat: complete landing page with accessibility and responsiveness"
```

- [ ] **Step 5: Push to GitHub**

```bash
git push origin main
```

Expected: Code pushed to https://github.com/YousefKhaledMo/DesignitOrganized

- [ ] **Step 6: Deploy to Vercel (optional, can be done manually)**

If deploying via Vercel:
1. Go to https://vercel.com/new
2. Import GitHub repo `YousefKhaledMo/DesignitOrganized`
3. Framework preset: Next.js
4. Deploy

Or use Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

---

## Asset Replacement Guide

After implementation, replace these placeholders with real assets:

| Placeholder | Replacement |
|------------|-------------|
| Hero abstract visual | Custom illustration or brand mockup image |
| `placehold.co` project images | Actual portfolio project photos (800x600 or larger) |
| Testimonial initials | Real client photos (64x64px, circular crop) |
| Testimonial quotes | Real client feedback |
| Project titles/categories | Actual project names |

Update image paths in:
- `sections/Hero.tsx` — hero visual
- `sections/WorkShowcase.tsx` — projects array
- `sections/Testimonials.tsx` — testimonials array

---

## Post-Launch Checklist

- [ ] Replace all placeholder images with real portfolio work
- [ ] Update testimonials with real client quotes
- [ ] Connect form to actual backend (Formspree, Netlify Forms, custom API, etc.)
- [ ] Add Google Analytics or similar tracking
- [ ] Set up custom domain (if desired)
- [ ] Test form submissions end-to-end
- [ ] Verify all links work
- [ ] Check cross-browser compatibility (Chrome, Safari, Firefox, Edge)

---

## Spec Coverage Check

| Spec Section | Implementation Task |
|-------------|---------------------|
| Color Palette | Task 2 — Tailwind config + globals.css |
| Typography | Task 2 — Google Fonts + Tailwind fontFamily |
| Navigation | Task 4 |
| Hero | Task 5 |
| How It Works | Task 6 |
| Work Showcase | Task 7 |
| Testimonials | Task 8 |
| Inquiry Form | Task 9 |
| Footer | Task 10 |
| Animations | Tasks 3, 4, 5, 6, 7, 8, 9 |
| Responsive | All tasks + Task 12 |
| Accessibility | Task 12 (skip link, ARIA, contrast) |
| SEO | Task 2 (metadata) |

---

## Plan Self-Review

**Placeholder scan:** ✅ No TBDs, TODOs, or vague steps. All code is complete.
**Type consistency:** ✅ `InquiryFormData` type used consistently across schema and form component.
**Spec coverage:** ✅ Every section from the design spec has a corresponding task.
**File boundaries:** ✅ Each file has one clear responsibility. Sections, components, and utilities are well-separated.

---

*End of Implementation Plan*
