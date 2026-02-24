"use client";

import Link from "next/link";
import { Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "For Business", href: "/business" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/qwikbuild", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/qwikbuild", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/qwikbuild", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer
      className="bg-sage-surface/60"
      style={{
        borderTop: "1px solid rgba(28, 24, 20, 0.05)",
      }}
    >
      <div className="max-w-container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            {/* AgentQ Logo */}
            <Link
              href="/"
              style={{
                fontFamily: '"PP Mori", system-ui, sans-serif',
                fontWeight: 800,
                fontSize: "24px",
                letterSpacing: "-0.063em",
                color: "#1C1814",
              }}
            >
              Agent<span style={{ color: "#007745" }}>Q</span>
            </Link>
            <p className="mt-1 text-xs text-cool-light">
              by <span
                style={{
                  fontFamily: '"PP Mori", system-ui, sans-serif',
                  fontWeight: 800,
                  letterSpacing: "-0.063em",
                }}
              >
                <span style={{ color: "#007745" }}>Q</span>wikbuild
              </span>
            </p>
            <p className="mt-4 text-sm text-stone leading-relaxed">
              Build production-ready apps in minutes. No coding required.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-button text-stone transition-all duration-300 hover:text-white hover:scale-105"
                    style={{
                      background: "#EAECE8",
                      border: "1px solid rgba(28, 24, 20, 0.08)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #007745, #2BA8A8)";
                      e.currentTarget.style.border = "1px solid transparent";
                      e.currentTarget.style.boxShadow = "0 4px 16px rgba(0, 119, 69, 0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#EAECE8";
                      e.currentTarget.style.border = "1px solid rgba(28, 24, 20, 0.08)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-display font-semibold text-warm-black mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors duration-300 hover:text-forest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-warm-black mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors duration-300 hover:text-forest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-display font-semibold text-warm-black mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors duration-300 hover:text-forest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(28, 24, 20, 0.05)" }}
        >
          <p className="text-sm text-stone text-center">
            &copy; {new Date().getFullYear()} Qwikbuild. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
