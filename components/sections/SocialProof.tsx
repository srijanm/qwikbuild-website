"use client";

import { VC_LOGOS } from "@/lib/content";

export default function SocialProof() {
  return (
    <section
      className="py-12 bg-sage-surface/50"
      style={{
        borderTop: "1px solid rgba(28, 24, 20, 0.05)",
        borderBottom: "1px solid rgba(28, 24, 20, 0.05)",
      }}
    >
      <div className="overflow-hidden">
        <p className="text-center text-sm text-stone mb-6">Backed by the best</p>
        <div className="relative">
          {/* Gradient masks */}
          <div
            className="absolute left-0 top-0 bottom-0 w-32 z-10"
            style={{
              background: "linear-gradient(to right, rgba(234,236,232,0.8), transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-32 z-10"
            style={{
              background: "linear-gradient(to left, rgba(234,236,232,0.8), transparent)",
            }}
          />

          {/* Scrolling logos */}
          <div className="flex animate-marquee">
            {[...VC_LOGOS, ...VC_LOGOS].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 h-10 w-32 flex items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
