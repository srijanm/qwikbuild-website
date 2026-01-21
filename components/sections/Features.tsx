"use client";

import { useState } from "react";
import { Globe, Shield, Users, Laptop } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";

const features = [
  {
    id: "websites",
    icon: Laptop,
    title: "Build custom websites & apps",
    description: "Transform your ideas into launch ready websites with built in AI, custom domains & instant deployment.",
    image: "/images/features/websites.png",
  },
  {
    id: "business",
    icon: Shield,
    title: "Build secure business tools",
    description: "Increase business productivity with AI driven, secure custom workflows built in hours, not months.",
    image: "/images/features/business.png",
  },
  {
    id: "human",
    icon: Users,
    title: "Human in the loop support",
    description: "Build scalable & secure applications with FDEs who help you architect solutions for your business.",
    image: "/images/features/human.png",
  },
  {
    id: "global",
    icon: Globe,
    title: "AI for the world",
    description: "The only builder that works on WhatsApp and understands over 57 languages.",
    image: "/images/features/global.png",
  },
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <Section id="features">
      <SectionHeading
        title="Focus on your idea, not coding, deploying or security."
        subtitle="Qwikbuild helps you build software you can use in minutes. Not vibe coded slop that frustrates you with security concerns, hosting or API connections."
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left: Feature Tiles */}
        <div className="space-y-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isActive = activeFeature === feature.id;

            return (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(isActive ? null : feature.id)}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-200 ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-sm"
                    : "border-border bg-white hover:border-text-secondary/30 hover:shadow-sm"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      isActive ? "bg-accent/10 text-accent" : "bg-surface text-text-secondary"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{feature.title}</h3>
                    <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Video/Image Display */}
        <div className="relative aspect-video bg-surface rounded-2xl border border-border overflow-hidden">
          {activeFeature === null ? (
            // Video placeholder
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <div className="w-0 h-0 border-l-[20px] border-l-accent border-y-[12px] border-y-transparent ml-1" />
                </div>
                <p className="text-sm text-text-secondary">Feature video placeholder</p>
              </div>
            </div>
          ) : (
            // Feature image
            features.map((feature) => (
              <div
                key={feature.id}
                className={`absolute inset-0 transition-opacity duration-300 flex items-center justify-center ${
                  activeFeature === feature.id ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <p className="text-sm text-text-secondary">{feature.title} image</p>
              </div>
            ))
          )}
        </div>
      </div>
    </Section>
  );
}
