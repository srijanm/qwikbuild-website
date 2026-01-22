"use client";

import { Section, GlassCard, GradientText, Button } from "@/components/ui";

export default function FinalCTA() {
  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(74,222,128,0.05) 50%, rgba(34,197,94,0.08) 100%)",
      }}
    >
      {/* Decorative floating gradient orbs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-40 animate-float"
        style={{
          background: "radial-gradient(circle, rgba(74, 222, 128, 0.3) 0%, rgba(34, 197, 94, 0.1) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-35"
        style={{
          background: "radial-gradient(circle, rgba(52, 211, 153, 0.35) 0%, rgba(16, 185, 129, 0.1) 40%, transparent 70%)",
          filter: "blur(50px)",
          animation: "float 4s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(74, 222, 128, 0.25) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-container mx-auto px-6 relative z-10">
        <GlassCard
          hover={false}
          glow={true}
          className="text-center max-w-4xl mx-auto py-16 lg:py-20 relative overflow-hidden"
        >
          {/* Subtle radial gradient behind text */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(ellipse at center, rgba(74, 222, 128, 0.15) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight font-display">
              Stop generating code.
              <br />
              <GradientText>Start building apps.</GradientText>
            </h2>
            <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto">
              Join 10,000+ builders creating production-ready applications in minutes.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">Start Building</Button>
              <Button variant="secondary" size="lg">Talk to Sales</Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
