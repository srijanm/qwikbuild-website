"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui";

interface PricingCardProps {
  name: string;
  price: string;
  priceINR?: string;
  period?: string;
  description?: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
  note?: string;
}

export default function PricingCard({
  name,
  price,
  priceINR,
  period = "/month",
  description,
  features,
  highlighted = false,
  ctaText = "Get Started",
  note,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col h-full rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
        highlighted ? "hover:shadow-[0_20px_60px_rgba(74,222,128,0.2)]" : "hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
      }`}
      style={{
        background: highlighted ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.7)",
        border: highlighted ? "2px solid transparent" : "1px solid rgba(255, 255, 255, 0.5)",
        backgroundImage: highlighted
          ? "linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), linear-gradient(135deg, #4ADE80, #22C55E)"
          : undefined,
        backgroundOrigin: "border-box",
        backgroundClip: highlighted ? "padding-box, border-box" : undefined,
        boxShadow: highlighted
          ? "0 8px 32px rgba(0, 0, 0, 0.08), 0 0 40px rgba(74, 222, 128, 0.15)"
          : "0 8px 32px rgba(0, 0, 0, 0.08)",
      }}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
            }}
          >
            Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-text-primary font-display">{name}</h3>
        <div className="mt-4 flex items-baseline gap-2">
          <span
            className={`text-4xl font-bold font-display ${
              highlighted
                ? "bg-gradient-to-r from-[#4ADE80] to-[#22C55E] bg-clip-text text-transparent"
                : "text-text-primary"
            }`}
          >
            {price}
          </span>
          {priceINR && (
            <span className="text-lg text-text-secondary">| {priceINR}</span>
          )}
        </div>
        {period && (
          <p className="text-sm text-text-secondary mt-1">{period}</p>
        )}
        {description && (
          <p className="text-sm text-text-secondary mt-3">{description}</p>
        )}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-text-secondary mb-4">Includes:</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
                }}
              >
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-text-primary">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {note && (
        <p className="text-xs text-text-secondary mt-4">{note}</p>
      )}

      <div className="mt-8">
        <Button
          variant={highlighted ? "primary" : "secondary"}
          className="w-full"
        >
          {ctaText}
        </Button>
      </div>
    </div>
  );
}
