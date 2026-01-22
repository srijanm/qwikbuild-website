"use client";

import { useState } from "react";
import Image from "next/image";
import { GlassCard } from "@/components/ui";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
}

export default function TestimonialCard({ quote, name, role, avatar }: TestimonialCardProps) {
  const [imageError, setImageError] = useState(false);

  // Generate initials for fallback
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <GlassCard className="h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative overflow-hidden">
      {/* Decorative quote mark */}
      <span
        className="absolute -top-4 -left-2 text-[120px] font-serif select-none pointer-events-none leading-none"
        style={{
          background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          opacity: 0.1,
        }}
      >
        &ldquo;
      </span>

      {/* Quote Text */}
      <blockquote className="relative text-lg text-text-primary leading-relaxed flex-1 z-10">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author Section */}
      <div className="mt-6 pt-6 border-t border-white/50 flex items-center gap-3 relative z-10">
        {/* Avatar with gradient ring */}
        <div
          className="w-12 h-12 rounded-full p-[2px] flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
          }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
            style={{
              background: avatar && !imageError ? "#f3f4f6" : "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
            }}
          >
            {avatar && !imageError ? (
              <Image
                src={avatar}
                alt={name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="text-white text-sm font-semibold">
                {initials}
              </span>
            )}
          </div>
        </div>
        <div>
          <p className="font-semibold text-text-primary font-display">{name}</p>
          <p className="text-sm text-text-secondary">{role}</p>
        </div>
      </div>
    </GlassCard>
  );
}
