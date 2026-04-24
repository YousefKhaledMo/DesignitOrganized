"use client";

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
