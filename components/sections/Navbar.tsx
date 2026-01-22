"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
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

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-white/80 backdrop-blur-xl border-b border-white/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <Image
              src="/images/logos/logo.png"
              alt="Qwikbuild"
              width={200}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-[#22C55E] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/business"
              className="text-sm font-medium text-text-secondary hover:text-[#22C55E] transition-colors duration-200"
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
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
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
        <div className="px-6 pb-6 pt-2 space-y-1 bg-white/80 backdrop-blur-xl border-t border-white/30">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="block py-3 font-medium text-text-secondary hover:text-[#22C55E] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/business"
            onClick={handleLinkClick}
            className="block py-3 font-medium text-text-secondary hover:text-[#22C55E] transition-colors duration-200"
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
