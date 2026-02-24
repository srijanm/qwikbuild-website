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
      <AnimatedHeading className="mb-12 md:mb-16 text-center">
        <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-semibold text-warm-black tracking-[-0.02em] leading-[1.2] font-display">
          <GradientText>Build something</GradientText> today.
        </h2>
        <p className="mt-4 text-lg text-stone max-w-2xl mx-auto leading-[1.7]">
          {INSPIRATION_CONTENT.subtitle}
        </p>
      </AnimatedHeading>

      {/* Project Card */}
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
          <GlassCard
            hover={false}
            className="relative aspect-[16/9] overflow-hidden p-0 transition-all duration-300 group-hover:shadow-[0_16px_48px_rgba(28,24,20,0.12)] group-hover:-translate-y-1"
          >
            {currentProject.media && currentProject.mediaType === "image" && (
              <Image
                src={currentProject.media}
                alt={currentProject.name}
                fill
                className="object-cover"
              />
            )}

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

            {!currentProject.media && (
              <div className="absolute inset-0 flex items-center justify-center bg-sage-surface/50">
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{ background: "rgba(0, 119, 69, 0.1)" }}
                  >
                    <Play className="w-7 h-7 text-forest ml-0.5" />
                  </div>
                  <p className="text-sm text-stone">{currentProject.name}</p>
                </div>
              </div>
            )}

            {/* Category Badge */}
            <div className="absolute top-4 left-4 z-10">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #007745, #2BA8A8)",
                }}
              >
                {currentProject.category}
              </span>
            </div>
          </GlassCard>

          {/* Project Info */}
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-semibold text-warm-black font-display group-hover:text-forest transition-colors duration-300">
              {currentProject.name}
            </h3>
            <p className="mt-2 text-stone max-w-2xl mx-auto">
              {currentProject.description}
            </p>
          </div>
        </a>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="hidden lg:block absolute left-0 top-1/3 -translate-x-14 p-2.5 rounded-full transition-all duration-200 hover:scale-110"
          style={{
            background: "#EAECE8",
            border: "1px solid rgba(28, 24, 20, 0.08)",
            boxShadow: "0 4px 12px rgba(28, 24, 20, 0.08)",
          }}
          aria-label="Previous project"
        >
          <ChevronLeft className="w-5 h-5 text-stone" />
        </button>
        <button
          onClick={goToNext}
          className="hidden lg:block absolute right-0 top-1/3 translate-x-14 p-2.5 rounded-full transition-all duration-200 hover:scale-110"
          style={{
            background: "#EAECE8",
            border: "1px solid rgba(28, 24, 20, 0.08)",
            boxShadow: "0 4px 12px rgba(28, 24, 20, 0.08)",
          }}
          aria-label="Next project"
        >
          <ChevronRight className="w-5 h-5 text-stone" />
        </button>
      </motion.div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {INSPIRATION_PROJECTS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-6"
                : "w-2 bg-cool-light hover:bg-stone"
            }`}
            style={
              index === currentIndex
                ? { background: "linear-gradient(135deg, #007745, #2BA8A8)" }
                : undefined
            }
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      {/* CTA */}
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
