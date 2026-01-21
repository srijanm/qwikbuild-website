"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui";

const categories = [
  { name: "Internal Business Tools", image: "/images/projects/business-tool.png" },
  { name: "Personal Websites", image: "/images/projects/personal-website.png" },
  { name: "Side Projects", image: "/images/projects/side-project.png" },
  { name: "SAAS Apps for making money", image: "/images/projects/saas-app.png" },
  { name: "Portfolios for designers & agencies", image: "/images/projects/portfolio.png" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % categories.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getOpacity = (index: number) => {
    const diff = (index - activeIndex + categories.length) % categories.length;
    if (diff === 0) return 1;
    if (diff === 1) return 0.5;
    if (diff === 2) return 0.3;
    return 0.15;
  };

  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.1]">
              Build ready to use apps in minutes.
            </h1>
            <p className="mt-6 text-xl text-text-secondary leading-relaxed">
              Includes AI, security, hosting & everything else you need. No coding skills required.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* QR Code Placeholder */}
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-surface border border-border rounded-lg flex items-center justify-center">
                  <span className="text-xs text-text-secondary">QR Code</span>
                </div>
                <div className="text-sm text-text-secondary">
                  <p className="font-medium text-text-primary">Scan to build on WhatsApp</p>
                  <p>Works in 57+ languages</p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-border" />
              <Button size="lg">Start Building</Button>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative">
            {/* Project Image */}
            <div className="relative aspect-[4/3] bg-surface rounded-2xl border border-border overflow-hidden mb-8">
              {categories.map((cat, index) => (
                <div
                  key={cat.name}
                  className={`absolute inset-0 transition-opacity duration-500 flex items-center justify-center ${
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {/* Placeholder - replace with actual images */}
                  <span className="text-text-secondary text-sm">{cat.name} preview</span>
                </div>
              ))}
            </div>

            {/* Category Selector */}
            <div className="space-y-1">
              <p className="text-lg text-text-secondary mb-3">Build</p>
              {categories.map((cat, index) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveIndex(index)}
                  className="block w-full text-left transition-all duration-300"
                  style={{ opacity: getOpacity(index) }}
                >
                  <span
                    className={`text-lg lg:text-xl ${
                      index === activeIndex
                        ? "text-text-primary font-semibold"
                        : "text-text-secondary font-normal"
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
