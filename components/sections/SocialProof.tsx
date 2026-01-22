"use client";

import { VC_LOGOS } from "@/lib/content";

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-white/50 bg-white/50 backdrop-blur-sm">
      {/* Marquee */}
      <div className="overflow-hidden">
        <p className="text-center text-sm text-text-secondary mb-6">Backed by the best</p>
        <div className="relative">
          {/* Gradient masks - updated for glass background */}
          <div
            className="absolute left-0 top-0 bottom-0 w-32 z-10"
            style={{
              background: "linear-gradient(to right, rgba(255,255,255,0.8), transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-32 z-10"
            style={{
              background: "linear-gradient(to left, rgba(255,255,255,0.8), transparent)",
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
                  className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
