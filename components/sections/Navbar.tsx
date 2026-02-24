"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Inspiration", href: "#inspiration" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-sage-wash/90 backdrop-blur-xl shadow-[0_1px_2px_rgba(28,24,20,0.05)]"
          : "bg-transparent"
      }`}
      style={
        scrolled || mobileMenuOpen
          ? { borderBottom: "1px solid rgba(28, 24, 20, 0.05)" }
          : undefined
      }
    >
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo — AgentQ */}
          <Link
            href="/"
            className="relative z-10"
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

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-stone hover:text-forest transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/business"
              className="text-sm font-medium text-stone hover:text-forest transition-colors duration-200"
            >
              For Business
            </Link>
          </div>

          {/* Desktop CTA */}
          <Button size="sm" className="hidden md:block">
            Start Building
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-stone hover:text-warm-black transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className="px-6 pb-6 pt-2 space-y-1 bg-sage-wash/95 backdrop-blur-xl"
          style={{ borderTop: "1px solid rgba(28, 24, 20, 0.05)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="block py-3 font-medium text-stone hover:text-forest transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/business"
            onClick={handleLinkClick}
            className="block py-3 font-medium text-stone hover:text-forest transition-colors duration-200"
          >
            For Business
          </Link>
          <div className="pt-4">
            <Button size="sm" className="w-full">
              Start Building
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
