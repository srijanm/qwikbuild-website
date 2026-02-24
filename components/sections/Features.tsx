"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { Section, GlassCard, GradientText, AnimatedHeading, StaggerContainer, StaggerItem } from "@/components/ui";
import { FEATURES_CONTENT, FEATURES_LIST } from "@/lib/content";

export default function Features() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeFeatureData = FEATURES_LIST.find(f => f.id === activeFeature);
  const mediaItems = activeFeatureData?.mediaItems || [];

  useEffect(() => {
    if (!activeFeature || mediaItems.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % mediaItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [activeFeature, mediaItems.length]);

  useEffect(() => {
    setCurrentSlideIndex(0);
  }, [activeFeature]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.muted = false;
            videoRef.current.play().catch(() => {
              if (videoRef.current) {
                videoRef.current.muted = true;
                setIsMuted(true);
              }
            });
            setIsMuted(false);
          } else if (!entry.isIntersecting && videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [activeFeature]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleFeatureClick = (feature: typeof FEATURES_LIST[0]) => {
    if (!feature.clickable) return;
    setActiveFeature(activeFeature === feature.id ? null : feature.id);
  };

  return (
    <Section id="features">
      <AnimatedHeading className="mb-12 md:mb-16 text-center">
        <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-semibold text-warm-black tracking-[-0.02em] leading-[1.2] font-display">
          Focus on your <GradientText>idea</GradientText>, not coding,{" "}
          <br className="hidden lg:block" />
          deploying or security.
        </h2>
        <p className="mt-4 text-lg text-stone max-w-2xl mx-auto leading-[1.7]">
          {FEATURES_CONTENT.subtitle}
        </p>
      </AnimatedHeading>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Feature Tiles */}
        <StaggerContainer className="space-y-4 lg:col-span-5">
          {FEATURES_LIST.map((feature) => {
            const isActive = activeFeature === feature.id;
            const isClickable = feature.clickable;

            return (
              <StaggerItem key={feature.id}>
                <div
                  onClick={() => handleFeatureClick(feature)}
                  className={`
                    w-full text-left p-6 rounded-card
                    transition-all duration-300 ease-out
                    ${isClickable ? "cursor-pointer hover:scale-[1.02]" : "cursor-default"}
                    ${isActive ? "shadow-lg" : isClickable ? "hover:shadow-md" : ""}
                  `}
                  style={isActive ? {
                    border: "2px solid #007745",
                    background: "#EAECE8",
                    boxShadow: "0 8px 32px rgba(28, 24, 20, 0.08), 0 0 0 1px rgba(0, 119, 69, 0.2)",
                    opacity: isClickable ? 1 : 0.7,
                  } : {
                    background: "#EAECE8",
                    border: "1px solid rgba(28, 24, 20, 0.08)",
                    boxShadow: "0 4px 12px rgba(28, 24, 20, 0.06)",
                    opacity: isClickable ? 1 : 0.7,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-button flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg, #007745, #2BA8A8)"
                          : "rgba(0, 119, 69, 0.1)",
                        boxShadow: isActive
                          ? "0 4px 12px rgba(0, 119, 69, 0.25)"
                          : "none",
                      }}
                    >
                      <span className="text-xl">{feature.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-warm-black font-display">{feature.title}</h3>
                      <p className="mt-1 text-sm text-stone leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Right: Video/Image Display */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <GlassCard glow={activeFeature !== null} hover={false} className="relative aspect-[5/4] overflow-hidden p-0">
            <div ref={containerRef} className="absolute inset-0">
            {activeFeature === null || mediaItems.length === 0 ? (
              FEATURES_CONTENT.defaultMedia.type === "video" ? (
                <>
                  <video
                    ref={videoRef}
                    src={FEATURES_CONTENT.defaultMedia.src}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    poster={FEATURES_CONTENT.defaultMedia.poster}
                    className="w-full h-full object-contain"
                  />
                  <button
                    onClick={toggleMute}
                    className="absolute bottom-4 right-4 z-10 p-2 rounded-full bg-warm-black/50 hover:bg-warm-black/70 transition-colors"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 text-off-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-off-white" />
                    )}
                  </button>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-sage-surface/50">
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{
                        background: "linear-gradient(135deg, #007745, #2BA8A8)",
                        boxShadow: "0 8px 24px rgba(0, 119, 69, 0.3)",
                      }}
                    >
                      <Play className="w-7 h-7 text-white ml-1" />
                    </div>
                    <p className="text-sm text-stone">Select a feature to preview</p>
                  </div>
                </div>
              )
            ) : (
              <>
                {mediaItems.map((item, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentSlideIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    {item.type === "image" ? (
                      <Image
                        src={item.src}
                        alt={`${activeFeatureData?.title} - ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ))}

                {mediaItems.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                    {mediaItems.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlideIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentSlideIndex ? "w-6" : "w-2 bg-off-white/50 hover:bg-off-white/70"
                        }`}
                        style={
                          index === currentSlideIndex
                            ? { background: "linear-gradient(135deg, #007745, #2BA8A8)" }
                            : undefined
                        }
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}
