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

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <GlassCard className="h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(28,24,20,0.1)] relative overflow-hidden">
      {/* Decorative quote mark */}
      <span
        className="absolute -top-4 -left-2 text-[120px] font-serif select-none pointer-events-none leading-none"
        style={{
          color: "rgba(0, 119, 69, 0.08)",
        }}
      >
        &ldquo;
      </span>

      {/* Quote Text */}
      <blockquote className="relative text-lg text-warm-black leading-relaxed flex-1 z-10">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author Section */}
      <div
        className="mt-6 pt-6 flex items-center gap-3 relative z-10"
        style={{ borderTop: "1px solid rgba(28, 24, 20, 0.08)" }}
      >
        {/* Avatar with gradient ring */}
        <div
          className="w-12 h-12 rounded-full p-[2px] flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #007745, #2BA8A8)",
          }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
            style={{
              background: avatar && !imageError ? "#EAECE8" : "linear-gradient(135deg, #007745, #2BA8A8)",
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
          <p className="font-semibold text-warm-black font-display">{name}</p>
          <p className="text-sm text-stone">{role}</p>
        </div>
      </div>
    </GlassCard>
  );
}
