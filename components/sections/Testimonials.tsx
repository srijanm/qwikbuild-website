"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui";
import TestimonialCard from "@/components/cards/TestimonialCard";

const testimonials = [
  {
    quote: "I built my entire portfolio in 20 minutes. The AI understood exactly what I wanted.",
    name: "Sarah K.",
    role: "Designer",
  },
  {
    quote: "We replaced three internal tools with custom Qwikbuild apps. Saved us months of dev time.",
    name: "Mike R.",
    role: "Operations Lead",
  },
  {
    quote: "Finally a builder that works in my language. Built my business site entirely on WhatsApp.",
    name: "Priya M.",
    role: "Entrepreneur",
  },
  {
    quote: "The human support is incredible. Had an FDE help me architect our entire workflow.",
    name: "James T.",
    role: "Startup Founder",
  },
  {
    quote: "From idea to deployed app in under an hour. This changes everything for small businesses.",
    name: "Lisa C.",
    role: "Small Business Owner",
  },
];

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = testimonials.length - visibleCount;

  const goToPrevious = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const visibleTestimonials = testimonials.slice(startIndex, startIndex + visibleCount);

  return (
    <Section id="testimonials">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
          Loved by builders everywhere
        </h2>
      </div>

      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          disabled={startIndex === 0}
          className={`absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 p-2 rounded-full border border-border bg-white transition-all z-10 ${
            startIndex === 0
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-surface hover:shadow-sm"
          }`}
          aria-label="Previous testimonials"
        >
          <ChevronLeft className="w-5 h-5 text-text-secondary" />
        </button>

        <button
          onClick={goToNext}
          disabled={startIndex >= maxIndex}
          className={`absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 p-2 rounded-full border border-border bg-white transition-all z-10 ${
            startIndex >= maxIndex
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-surface hover:shadow-sm"
          }`}
          aria-label="Next testimonials"
        >
          <ChevronRight className="w-5 h-5 text-text-secondary" />
        </button>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {visibleTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={startIndex + index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setStartIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === startIndex ? "bg-accent" : "bg-border"
            }`}
            aria-label={`Go to testimonial group ${index + 1}`}
          />
        ))}
      </div>
    </Section>
  );
}
