"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section, GradientText, AnimatedHeading } from "@/components/ui";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { TESTIMONIALS } from "@/lib/content";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Responsive visible count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  const goToPrevious = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Ensure startIndex is valid when visibleCount changes
  useEffect(() => {
    if (startIndex > maxIndex) {
      setStartIndex(maxIndex);
    }
  }, [maxIndex, startIndex]);

  const visibleTestimonials = TESTIMONIALS.slice(startIndex, startIndex + visibleCount);

  return (
    <Section id="testimonials">
      <AnimatedHeading className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight font-display">
          Loved by <GradientText>builders</GradientText> everywhere
        </h2>
      </AnimatedHeading>

      <motion.div
        className="relative px-2 md:px-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
      >
        {/* Navigation Arrows - Hidden on mobile */}
        <button
          onClick={goToPrevious}
          disabled={startIndex === 0}
          className={`hidden md:flex absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 p-2.5 rounded-full backdrop-blur-sm transition-all z-10 items-center justify-center ${
            startIndex === 0
              ? "opacity-30 cursor-not-allowed"
              : "hover:scale-110"
          }`}
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
          }}
          aria-label="Previous testimonials"
        >
          <ChevronLeft className="w-5 h-5 text-text-secondary" />
        </button>

        <button
          onClick={goToNext}
          disabled={startIndex >= maxIndex}
          className={`hidden md:flex absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 p-2.5 rounded-full backdrop-blur-sm transition-all z-10 items-center justify-center ${
            startIndex >= maxIndex
              ? "opacity-30 cursor-not-allowed"
              : "hover:scale-110"
          }`}
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
          }}
          aria-label="Next testimonials"
        >
          <ChevronRight className="w-5 h-5 text-text-secondary" />
        </button>

        {/* Cards Grid - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleTestimonials.map((testimonial, index) => (
            <motion.div
              key={startIndex + index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <TestimonialCard
                quote={testimonial.quote}
                name={testimonial.name}
                role={testimonial.role}
                avatar={testimonial.avatar}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Dot indicators - Gradient active state */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setStartIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === startIndex
                ? "w-6"
                : "w-2 hover:bg-text-secondary/50"
            }`}
            style={
              index === startIndex
                ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                : {
                    background: "rgba(255, 255, 255, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.5)",
                  }
            }
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </Section>
  );
}
