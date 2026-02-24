"use client";

import { GradientText, Button } from "@/components/ui";

export default function FinalCTA() {
  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(244,246,243,0) 0%, rgba(0,119,69,0.04) 50%, rgba(0,119,69,0.08) 100%)",
      }}
    >
      {/* Decorative floating gradient orbs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30 animate-float"
        style={{
          background: "radial-gradient(circle, rgba(0, 119, 69, 0.2) 0%, rgba(0, 119, 69, 0.05) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(43, 168, 168, 0.25) 0%, rgba(43, 168, 168, 0.05) 40%, transparent 70%)",
          filter: "blur(50px)",
          animation: "float 4s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(0, 119, 69, 0.15) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-container mx-auto px-6 lg:px-12 relative z-10">
        <div
          className="text-center max-w-4xl mx-auto py-16 lg:py-20 px-8 relative overflow-hidden rounded-container"
          style={{
            background: "#EAECE8",
            border: "1px solid rgba(28, 24, 20, 0.08)",
            boxShadow: "0 8px 32px rgba(28, 24, 20, 0.08), 0 0 40px rgba(0, 119, 69, 0.08)",
          }}
        >
          {/* Subtle radial gradient */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0, 119, 69, 0.1) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-semibold text-warm-black tracking-[-0.02em] leading-[1.2] font-display">
              Stop generating code.
              <br />
              <GradientText>Start building apps.</GradientText>
            </h2>
            <p className="mt-6 text-lg text-stone max-w-2xl mx-auto leading-[1.7]">
              Join 10,000+ builders creating production-ready applications in minutes.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">Start Building</Button>
              <Button variant="secondary" size="lg">Talk to Sales</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
