"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import { Button, GradientText, FloatingBadge, GlassCard } from "@/components/ui";
import { HERO_CONTENT, HERO_CATEGORIES } from "@/lib/content";

const placeholderAvatars = [
  "https://i.pravatar.cc/100?img=1",
  "https://i.pravatar.cc/100?img=2",
  "https://i.pravatar.cc/100?img=3",
  "https://i.pravatar.cc/100?img=4",
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CATEGORIES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Column - Staggered fade-in */}
          <motion.div
            className="flex flex-col"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Zone 1: Headline Area */}
            <div>
              <motion.h1
                variants={fadeInUp}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.1] font-display"
              >
                Build <GradientText>ready to use apps</GradientText> in minutes.
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mt-6 text-xl text-text-secondary leading-relaxed"
              >
                {HERO_CONTENT.subtitle}
              </motion.p>
            </div>

            {/* Zone 2: Stats + CTA Area */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-12 lg:mt-16 space-y-8"
            >
              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-4 md:gap-6 text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <GradientText as="span" className="text-2xl font-bold">{HERO_CONTENT.stats.users}</GradientText>
                  <span className="text-base">users</span>
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-1.5">
                  <GradientText as="span" className="text-2xl font-bold">{HERO_CONTENT.stats.countries}</GradientText>
                  <span className="text-base">countries</span>
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-1.5">
                  <GradientText as="span" className="text-2xl font-bold">{HERO_CONTENT.stats.apps}</GradientText>
                  <span className="text-base">apps built</span>
                </div>
              </div>

              {/* QR + Button Row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* QR Code */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-white border border-border rounded-xl flex items-center justify-center shadow-sm overflow-hidden p-2">
                    <Image
                      src={HERO_CONTENT.qrCode.image}
                      alt="Scan to build on WhatsApp"
                      width={72}
                      height={72}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-sm text-text-secondary">
                    <p className="font-medium text-text-primary">{HERO_CONTENT.qrCode.title}</p>
                    <p>{HERO_CONTENT.qrCode.subtitle}</p>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-12 bg-border" />
                <Button size="lg">{HERO_CONTENT.cta.primary}</Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Fade-in-up */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          >
            {/* Floating Badge */}
            <div className="mb-6">
              <FloatingBadge
                text={`Trusted by ${HERO_CONTENT.stats.users} Users`}
                avatars={placeholderAvatars}
              />
            </div>

            {/* Project Media - Glass Card */}
            <GlassCard hover={false} className="relative aspect-[4/3] overflow-hidden mb-8 p-0">
              {HERO_CATEGORIES.map((cat, index) => (
                <div
                  key={cat.name}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {/* Image */}
                  {cat.media && cat.mediaType === "image" && (
                    <Image
                      src={cat.media}
                      alt={cat.name}
                      fill
                      className="object-cover"
                    />
                  )}

                  {/* Video */}
                  {cat.media && cat.mediaType === "video" && (
                    <video
                      src={cat.media}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )}

                  {/* Placeholder fallback */}
                  {!cat.media && (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface/50">
                      <div className="text-center">
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
                          style={{
                            background: "linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(22, 163, 74, 0.15) 100%)",
                          }}
                        >
                          <Play className="w-6 h-6 text-[#16A34A] ml-0.5" />
                        </div>
                        <p className="text-sm text-text-secondary">{cat.name}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </GlassCard>

            {/* Category Selector - Horizontal with fade animation */}
            <div>
              {/* Category text with fade animation */}
              <div className="relative h-14 sm:h-8 mb-4">
                {HERO_CATEGORIES.map((cat, index) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveIndex(index)}
                    className={`absolute left-0 top-0 transition-all duration-500 ease-out ${
                      index === activeIndex
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-4 pointer-events-none"
                    }`}
                  >
                    <GradientText className="text-lg sm:text-xl lg:text-2xl font-display font-semibold leading-tight">
                      {cat.name}
                    </GradientText>
                  </button>
                ))}
              </div>

              {/* Dot indicators */}
              <div className="flex items-center gap-2">
                {HERO_CATEGORIES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? "w-6" : "w-2 bg-border hover:bg-text-secondary/50"
                    }`}
                    style={
                      index === activeIndex
                        ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                        : undefined
                    }
                    aria-label={`View ${HERO_CATEGORIES[index].name}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
