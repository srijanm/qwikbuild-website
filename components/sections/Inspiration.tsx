"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { Section, GlassCard, GradientText, AnimatedHeading, Button } from "@/components/ui";
import { INSPIRATION_CONTENT, INSPIRATION_PROJECTS } from "@/lib/content";

export default function Inspiration() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? INSPIRATION_PROJECTS.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === INSPIRATION_PROJECTS.length - 1 ? 0 : prev + 1));
  };

  const currentProject = INSPIRATION_PROJECTS[currentIndex];

  return (
    <Section id="inspiration">
      {/* Animated Section Heading */}
      <AnimatedHeading className="mb-12 md:mb-16 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight font-display">
          <GradientText>Build something</GradientText> today.
        </h2>
        <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
          {INSPIRATION_CONTENT.subtitle}
        </p>
      </AnimatedHeading>

      {/* Project Card - Animated */}
      <motion.div
        className="relative max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <a
          href={currentProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
        >
          {/* Media Container - GlassCard */}
          <GlassCard
            hover={false}
            className="relative aspect-[16/9] overflow-hidden p-0 transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] group-hover:-translate-y-1"
          >
            {/* Image */}
            {currentProject.media && currentProject.mediaType === "image" && (
              <Image
                src={currentProject.media}
                alt={currentProject.name}
                fill
                className="object-cover"
              />
            )}

            {/* Video */}
            {currentProject.media && currentProject.mediaType === "video" && (
              <video
                src={currentProject.media}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            )}

            {/* Placeholder fallback */}
            {!currentProject.media && (
              <div className="absolute inset-0 flex items-center justify-center bg-surface/50">
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{
                      background: "linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(22, 163, 74, 0.15) 100%)",
                    }}
                  >
                    <Play className="w-7 h-7 text-[#16A34A] ml-0.5" />
                  </div>
                  <p className="text-sm text-text-secondary">{currentProject.name}</p>
                </div>
              </div>
            )}

            {/* Category Badge - Gradient Green */}
            <div className="absolute top-4 left-4 z-10">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
                }}
              >
                {currentProject.category}
              </span>
            </div>
          </GlassCard>

          {/* Project Info */}
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-semibold text-text-primary font-display group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#4ADE80] group-hover:to-[#22C55E] group-hover:bg-clip-text transition-all duration-300">
              {currentProject.name}
            </h3>
            <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
              {currentProject.description}
            </p>
          </div>
        </a>

        {/* Navigation Arrows - Glass styled (hidden on mobile) */}
        <button
          onClick={goToPrevious}
          className="hidden lg:block absolute left-0 top-1/3 -translate-x-14 p-2.5 rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
          }}
          aria-label="Previous project"
        >
          <ChevronLeft className="w-5 h-5 text-text-secondary" />
        </button>
        <button
          onClick={goToNext}
          className="hidden lg:block absolute right-0 top-1/3 translate-x-14 p-2.5 rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
          }}
          aria-label="Next project"
        >
          <ChevronRight className="w-5 h-5 text-text-secondary" />
        </button>
      </motion.div>

      {/* Dot Indicators - Gradient active state */}
      <div className="flex justify-center gap-2 mt-8">
        {INSPIRATION_PROJECTS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-6"
                : "w-2 bg-border hover:bg-text-secondary/50"
            }`}
            style={
              index === currentIndex
                ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                : undefined
            }
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      {/* CTA - Animated */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Button size="lg">Start building</Button>
      </motion.div>
    </Section>
  );
}
