"use client";

import Image from "next/image";
import { BUSINESS_LOGOS } from "@/lib/content";

export default function BusinessLogoMarquee() {
  return (
    <section className="py-16 bg-white/50 backdrop-blur-sm border-y border-gray-200/50">
      <div className="text-center mb-8">
        <p className="text-sm font-medium text-text-secondary">
          Loved by users & teams from
        </p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Scrolling logos */}
        <div className="flex animate-marquee">
          {[...BUSINESS_LOGOS, ...BUSINESS_LOGOS].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 h-12 w-36 flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={140}
                height={50}
                className="h-10 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
