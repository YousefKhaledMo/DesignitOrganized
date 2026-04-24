# DesignitOrganized Landing Page — Design Spec

**Date:** 2026-04-24  
**Status:** Approved  
**Target Audience:** Small business owners who need professional brand identity  
**Primary Goal:** Drive project inquiry form submissions  
**Aesthetic Direction:** Warm, Approachable, Trustworthy

---

## 1. Overview

A single-page landing page for **DesignitOrganized**, a branding and templates studio serving small businesses. The page must feel warm, professional, and organized — reinforcing the brand promise in its very structure. The primary conversion goal is getting visitors to fill out a project inquiry form.

---

## 2. Design Philosophy

### Emotional Goal
Make overwhelmed small business owners feel: *"This person gets me, and they can help me look put-together without the stress."*

### Core Principles
- **Warmth over flash:** Soft colors, friendly typography, human tone
- **Organization as proof:** The page itself should feel structured and easy to navigate
- **Trust before ask:** Showcase work and process before pushing for the form
- **Low friction:** The inquiry form should feel like starting a conversation, not applying for a loan

---

## 3. Color Palette

| Role | Color Name | Hex | Usage |
|------|-----------|-----|-------|
| Background Primary | Warm Cream | `#FAF6F1` | Page background, hero, most sections |
| Background Secondary | Warm Beige | `#F0EAE3` | Footer, alternating section backgrounds |
| Card Background | Soft White | `#FFFFFF` | Cards, form container, testimonials |
| Primary Text | Deep Charcoal | `#2C2C2C` | Headlines, body text, icons |
| Accent Primary | Sage Green | `#6B8F71` | Primary buttons, links, highlights, CTAs |
| Accent Secondary | Warm Terracotta | `#D4A373` | Secondary buttons, decorative accents, hover states |
| Muted Text | Warm Gray | `#7A7A7A` | Captions, placeholders, secondary labels |
| Border/Light | Cream Border | `#E8E2DB` | Card borders, dividers, input borders |

### Usage Rules
- Background colors should flow: Warm Cream → Soft White (cards) → Warm Beige (footer)
- Sage Green is the primary action color; use sparingly for maximum impact
- Terracotta is for secondary actions, hover states, and decorative flourishes
- Never place charcoal text directly on sage green — use white text on sage buttons

---

## 4. Typography

| Role | Font Family | Weight | Size (Desktop) | Size (Mobile) | Line Height |
|------|-------------|--------|----------------|---------------|-------------|
| Hero Headline | Playfair Display | 700 | 56px | 36px | 1.15 |
| Section Headline | Playfair Display | 600 | 40px | 28px | 1.2 |
| Subheadline | Inter | 400 | 20px | 16px | 1.5 |
| Body | Inter | 400 | 16-18px | 16px | 1.6 |
| Labels/Overlines | Inter | 600 | 12px | 12px | 1.4 |
| Button Text | Inter | 600 | 16px | 16px | 1 |
| Form Labels | Inter | 500 | 14px | 14px | 1.4 |

### Typography Rules
- Headlines use Playfair Display for warmth and elegance
- Body text uses Inter for readability and professionalism
- Labels/overlines are uppercase with letter-spacing (0.1em)
- Minimum readable body text size: 16px (accessibility)

---

## 5. Page Structure & Sections

### Section 1: Navigation
- **Position:** Fixed/sticky top on scroll
- **Height:** ~72px desktop, ~64px mobile
- **Background:** White with subtle bottom border (`#E8E2DB`) or blur backdrop when sticky
- **Content:**
  - Left: "DesignitOrganized" wordmark logo (Playfair Display, 24px, charcoal)
  - Right: Links — Work, Services, About, Contact
  - Far Right: CTA button "Start Your Project" (small, sage green)
- **Mobile:** Hamburger menu, logo centered or left-aligned
- **Behavior:** Transparent on hero, becomes white with shadow on scroll

### Section 2: Hero
- **Background:** Warm Cream (`#FAF6F1`)
- **Layout:** Two-column on desktop (text left, visual right), stacked on mobile
- **Height:** ~90-100vh on desktop, auto on mobile
- **Content:**
  - Overline: "BRANDING & TEMPLATES FOR SMALL BUSINESSES" (uppercase, muted gray, 12px)
  - Headline: "Your brand, beautifully organized" (Playfair Display, 56px)
  - Subheadline: "Professional branding and templates that help small businesses look put-together and feel confident — without the overwhelm." (Inter, 20px, muted gray)
  - Primary CTA: "Start Your Project" → scrolls to inquiry form (Sage Green button, white text)
  - Secondary CTA: "See Our Work" → scrolls to showcase (text link or outlined button, terracotta)
  - Right side: Abstract brand mockup or warm illustration (not too busy)
- **Spacing:** Generous padding top (~120px) to clear nav, ~80px bottom

### Section 3: How It Works
- **Background:** Soft White (`#FFFFFF`)
- **Layout:** 3-column grid on desktop, stacked on mobile
- **Content:**
  - Overline: "SIMPLE PROCESS"
  - Headline: "How It Works"
  - 3 Step Cards:
    1. **Share Your Vision** — "Tell us about your business and goals" (icon: lightbulb or chat)
    2. **We Design & Organize** — "We create your brand identity and templates" (icon: palette or layers)
    3. **You Launch Confidently** — "Everything delivered, ready to use" (icon: rocket or checkmark)
  - Each card: Icon (terracotta or sage), bold title, description text, subtle card shadow
- **Spacing:** ~100px vertical padding

### Section 4: Work Showcase
- **Background:** Warm Cream (`#FAF6F1`)
- **Layout:** 3-column grid on desktop, 2 on tablet, 1 on mobile
- **Content:**
  - Overline: "RECENT WORK"
  - Headline: "Projects We Love"
  - Project Cards (3-6 items):
    - Thumbnail image (aspect ratio 4:3 or 3:2)
    - Project type label (e.g., "Bakery Branding")
    - Optional: "View Project" link
  - Card hover: Slight lift (`translateY(-4px)`), enhanced shadow
  - CTA below grid: "Have a project in mind? Let's talk." → scrolls to form (text link, sage green)
- **Spacing:** ~100px vertical padding

### Section 5: Social Proof / Testimonials
- **Background:** Soft White (`#FFFFFF`)
- **Layout:** 2-3 testimonial cards in a row, or carousel on mobile
- **Content:**
  - Overline: "WHAT CLIENTS SAY"
  - Headline: "Kind Words"
  - Testimonial Cards:
    - Client photo (circular, 64px) or initials avatar
    - Quote text (italic, 18px)
    - Name + Business name (bold + muted)
  - Optional: Small logo row "Trusted by..." below testimonials
- **Spacing:** ~100px vertical padding

### Section 6: Inquiry Form
- **Background:** Warm Cream (`#FAF6F1`)
- **Layout:** Centered form card on desktop (~max-width 640px), full-width on mobile
- **Content:**
  - Overline: "LET'S CREATE SOMETHING GREAT"
  - Headline: "Tell me about your project"
  - Subheadline: "Fill this out and I'll get back to you within 24 hours."
  - Form Fields:
    - Name (text input, required)
    - Email (email input, required)
    - Business Name (text input, optional)
    - What do you need help with? (select dropdown: Branding, Templates, Both, Not sure yet)
    - Tell me a bit about your project (textarea, 4-6 rows)
    - Budget range (select dropdown: Under $500, $500-$1,500, $1,500-$3,000, $3,000+, Not sure)
  - Submit Button: "Send My Inquiry" (Sage Green, full-width on mobile)
  - Success State: Friendly message — "Thanks! I'll be in touch soon." with a small checkmark icon
  - Error State: Inline validation, red border on invalid fields, friendly error messages
- **Form Card Styling:** White background, rounded corners (12-16px), subtle shadow, ~48px internal padding
- **Input Styling:** Rounded corners (8px), light border (`#E8E2DB`), focus state: sage green border
- **Spacing:** ~120px vertical padding

### Section 7: Footer
- **Background:** Warm Beige (`#F0EAE3`)
- **Layout:** Multi-column on desktop, stacked on mobile
- **Content:**
  - Left: Logo + tagline: "Professional branding, beautifully organized."
  - Middle: Quick links — Work, Services, About, Contact
  - Right: Social media icons (if applicable)
  - Bottom: Copyright "© 2026 DesignitOrganized. Made with care."
- **Spacing:** ~64px top padding, ~32px bottom

---

## 6. Component Design

### Buttons

**Primary Button (Sage Green)**
- Background: `#6B8F71`
- Text: White, Inter 600, 16px
- Padding: 14px 32px
- Border radius: 8px
- Hover: Background darkens to `#5A7A60`, slight shadow
- Active: Scale to 0.98

**Secondary Button (Outlined)**
- Background: Transparent
- Border: 2px solid `#D4A373`
- Text: `#D4A373`, Inter 600, 16px
- Padding: 12px 30px
- Border radius: 8px
- Hover: Background fills with `#D4A373`, text turns white

**Text Link**
- Color: `#6B8F71`
- Underline on hover
- Font weight: 600

### Cards

**Project Card**
- Background: White
- Border radius: 12px
- Shadow: `0 2px 8px rgba(0,0,0,0.06)`
- Hover: `transform: translateY(-4px)`, shadow intensifies
- Overflow hidden for image

**Testimonial Card**
- Background: White
- Border radius: 16px
- Shadow: `0 4px 12px rgba(0,0,0,0.04)`
- Padding: 32px
- Quote text in italic

**Step Card (How It Works)**
- Background: White
- Border radius: 12px
- Shadow: `0 2px 8px rgba(0,0,0,0.06)`
- Padding: 32px
- Icon: 48px, colored (sage or terracotta)

### Form Inputs
- Background: White
- Border: 1px solid `#E8E2DB`
- Border radius: 8px
- Padding: 12px 16px
- Font: Inter 16px
- Focus: Border color `#6B8F71`, subtle glow shadow
- Placeholder color: `#B0B0B0`

---

## 7. Animations & Interactions

### Scroll Reveal
- Each section fades in + translates up (`translateY(20px)` → `0`) as it enters viewport
- Duration: 600ms
- Easing: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out-quad)
- Stagger: Cards within a section stagger by 100ms

### Hover Effects
- Buttons: Darken background, add shadow
- Cards: Lift (`translateY(-4px)`), shadow deepens
- Links: Underline animation (width 0 → 100%)
- Images: Subtle scale (`scale(1.02)`) within card overflow

### Form Interactions
- Input focus: Border color transition, subtle shadow
- Submit button: Loading state (spinner or "Sending..." text)
- Success: Form fades out, success message fades in with checkmark animation
- Error: Shake animation on invalid fields, red border

### Navigation
- On scroll past hero: Nav transitions from transparent to white with `box-shadow: 0 2px 10px rgba(0,0,0,0.05)`
- Smooth scroll to sections on nav link click
- Mobile menu: Slide in from right with overlay backdrop

---

## 8. Responsive Breakpoints

| Breakpoint | Width | Key Changes |
|-----------|-------|-------------|
| Mobile | < 640px | Single column, hamburger nav, stacked hero, full-width form |
| Tablet | 640px – 1024px | 2-column grids, medium nav, side-by-side hero |
| Desktop | > 1024px | Full layout as designed, max-width containers (~1200px) |

### Mobile-Specific Notes
- Hero headline: 36px
- Section headlines: 28px
- All grids collapse to single column
- Form card becomes full-width with reduced padding
- Touch targets: Minimum 44px height for buttons and inputs
- Reduce vertical padding by ~30%

---

## 9. Assets Needed

### Images
- [ ] Hero visual/illustration (abstract brand mockup or warm illustration)
- [ ] 3-6 project showcase thumbnails (portfolio work)
- [ ] 2-3 client photos for testimonials (or use initials avatars as fallback)

### Icons
- [ ] Lightbulb / chat icon (How It Works - Step 1)
- [ ] Palette / layers icon (How It Works - Step 2)
- [ ] Rocket / checkmark icon (How It Works - Step 3)
- [ ] Social media icons (Footer)
- [ ] Hamburger menu icon (Mobile nav)
- [ ] Close icon (Mobile menu)
- [ ] Checkmark icon (Form success state)

**Icon Source:** Lucide React (lightweight, consistent, React-friendly)

---

## 10. Copy Document

### Navigation
- Logo: "DesignitOrganized"
- Links: Work, Services, About, Contact
- CTA: "Start Your Project"

### Hero
- Overline: "BRANDING & TEMPLATES FOR SMALL BUSINESSES"
- Headline: "Your brand, beautifully organized"
- Subheadline: "Professional branding and templates that help small businesses look put-together and feel confident — without the overwhelm."
- Primary CTA: "Start Your Project"
- Secondary CTA: "See Our Work"

### How It Works
- Overline: "SIMPLE PROCESS"
- Headline: "How It Works"
- Step 1: "Share Your Vision" / "Tell us about your business and goals"
- Step 2: "We Design & Organize" / "We create your brand identity and templates"
- Step 3: "You Launch Confidently" / "Everything delivered, ready to use"

### Work Showcase
- Overline: "RECENT WORK"
- Headline: "Projects We Love"
- CTA: "Have a project in mind? Let's talk."

### Testimonials
- Overline: "WHAT CLIENTS SAY"
- Headline: "Kind Words"

### Inquiry Form
- Overline: "LET'S CREATE SOMETHING GREAT"
- Headline: "Tell me about your project"
- Subheadline: "Fill this out and I'll get back to you within 24 hours."
- Fields:
  - Name (placeholder: "Your name")
  - Email (placeholder: "your@email.com")
  - Business Name (placeholder: "Your business name")
  - Service needed (options as listed above)
  - Project details (placeholder: "Tell me about your vision, goals, and anything else you'd like to share...")
  - Budget range (options as listed above)
- Submit: "Send My Inquiry"
- Success: "Thanks! I'll be in touch soon."

### Footer
- Tagline: "Professional branding, beautifully organized."
- Copyright: "© 2026 DesignitOrganized. Made with care."

---

## 11. Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | Next.js 14+ (App Router) | SEO-friendly, fast, easy deployment |
| Language | TypeScript | Type safety, better DX |
| Styling | Tailwind CSS | Rapid development, design system consistency |
| UI Components | shadcn/ui | Accessible, customizable base components |
| Animations | Framer Motion | Declarative React animations, scroll triggers |
| Forms | React Hook Form + Zod | Performance, validation |
| Icons | Lucide React | Lightweight, consistent |
| Fonts | Google Fonts (Playfair Display, Inter) | CDN-hosted, fast |
| Deployment | Vercel | One-click Next.js deployment |

---

## 12. SEO & Performance

### Meta Tags
- Title: "DesignitOrganized | Professional Branding & Templates for Small Businesses"
- Description: "We help small businesses look put-together with professional branding and templates. Book your project today."
- Open Graph: Title, description, hero image

### Performance Targets
- Lighthouse Performance: > 90
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Images: WebP format, lazy loading, responsive srcset
- Fonts: `font-display: swap`, preload critical fonts

### Accessibility
- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA labels on interactive elements
- Focus visible states
- Color contrast ratios ≥ 4.5:1 for body text
- Form labels associated with inputs
- Skip-to-content link

---

## 13. Open Questions / Decisions Log

| Date | Question | Decision | By |
|------|----------|----------|-----|
| 2026-04-24 | Target audience | Small business owners | User |
| 2026-04-24 | Primary CTA | Fill out project inquiry form | User |
| 2026-04-24 | Aesthetic direction | Warm & Approachable (Option C) | User |
| 2026-04-24 | Page structure | Hybrid: Trust-Builder → Showcase → Convert | User |
| 2026-04-24 | Tech stack | Next.js + Tailwind + Framer Motion | Designer |

---

## 14. Success Criteria

- [ ] Page loads in under 3 seconds on 4G
- [ ] Lighthouse score ≥ 90 across all categories
- [ ] Form submission works end-to-end
- [ ] Fully responsive across mobile, tablet, desktop
- [ ] All animations run at 60fps
- [ ] Accessibility audit passes (WCAG 2.1 AA)
- [ ] Design matches spec within visual tolerance

---

*End of Design Spec*
