"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button, GradientText, GlassCard } from "@/components/ui";

// Synced slideshow - each slide has an image and a category label
const heroSlideshow = [
  { src: "/images/projects/inventory.webp", category: "Inventory Management" },
  { src: "/images/projects/expense-management.webp", category: "Expense Tracking" },
  { src: "/images/projects/booking-system.webp", category: "Booking Systems" },
  { src: "/images/projects/project-management.webp", category: "Project Management" },
  { src: "/images/projects/process-model.webp", category: "Process Modeling" },
  { src: "/images/projects/saas-app.png", category: "SaaS Dashboards" },
  { src: "/images/projects/saas-app-2.webp", category: "Analytics Tools" },
  { src: "/images/projects/business-tool.png", category: "Internal Tools" },
];

export default function BusinessHero() {
  const [slideIndex, setSlideIndex] = useState(0);

  // Auto-rotate hero slideshow (synced with categories)
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlideshow.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-24 pb-12 lg:pt-28 lg:pb-16">
      <div className="max-w-container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.1] font-display">
              Custom apps for your business{" "}
              <GradientText as="span">launched in hours</GradientText>, not months.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-xl text-text-secondary leading-relaxed">
              Create AI powered custom tools like dashboards, booking systems & GTM assistants.
            </p>

            {/* Value Prop */}
            <p className="mt-4 text-lg font-medium text-text-primary">
              Save at least <GradientText as="span" className="font-bold">75% time & money</GradientText> as opposed to agencies or outsourced development.
            </p>

            {/* CTA */}
            <div className="mt-8">
              <Button size="lg">Book a Call</Button>
            </div>
          </div>

          {/* Right Column - Slideshow */}
          <div>
            <GlassCard hover={false} className="relative aspect-[4/3] overflow-hidden p-0">
              {heroSlideshow.map((item, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === slideIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={`Business tool example ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}

              {/* Slide indicators */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                {heroSlideshow.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSlideIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === slideIndex ? "w-5" : "w-2 bg-white/50 hover:bg-white/70"
                    }`}
                    style={
                      index === slideIndex
                        ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                        : undefined
                    }
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </GlassCard>

            {/* Synced Category Label */}
            <div className="mt-4 text-center">
              <p className="text-sm text-text-secondary mb-1">Build</p>
              <div className="relative h-8 overflow-hidden">
                {heroSlideshow.map((item, index) => (
                  <div
                    key={index}
                    className={`absolute inset-x-0 transition-all duration-500 ease-out ${
                      index === slideIndex
                        ? "opacity-100 translate-y-0"
                        : index < slideIndex
                        ? "opacity-0 -translate-y-full"
                        : "opacity-0 translate-y-full"
                    }`}
                  >
                    <GradientText className="text-xl lg:text-2xl font-display font-semibold">
                      {item.category}
                    </GradientText>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
